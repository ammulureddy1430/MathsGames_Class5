import Phaser from "phaser";
import { gameLibrary, type GameRound, type PlayableGame } from "../../data/gameLibrary";
import { emitRecipeResult } from "../events";

const palette = {
  ink: 0x12231f,
  leaf: 0x0f766e,
  mint: 0xd9f7e8,
  mango: 0xf59e0b,
  purple: 0x7c3aed,
  sky: 0x0ea5e9,
  white: 0xffffff
};

export class FractionKitchenScene extends Phaser.Scene {
  private activeLevel = 1;
  private currentRoundIndex = 0;
  private gameConfig: PlayableGame = gameLibrary[0];
  private hintsUsed = 0;
  private promptText?: Phaser.GameObjects.Text;
  private targetText?: Phaser.GameObjects.Text;
  private pieces: Phaser.GameObjects.Container[] = [];
  private visualObjects: Phaser.GameObjects.GameObject[] = [];
  private floatingTweens: Phaser.Tweens.Tween[] = [];

  constructor() {
    super("FractionKitchenScene");
  }

  init(data: { level?: number; gameConfig?: PlayableGame }) {
    this.activeLevel = data.level ?? 1;
    this.gameConfig = data.gameConfig ?? gameLibrary[0];
    this.currentRoundIndex = 0;
    this.hintsUsed = 0;
  }

  create() {
    this.cameras.main.setBackgroundColor("#f8fafc");
    this.drawWorld();
    this.buildChallenge();
  }

  public showHint() {
    this.hintsUsed += 1;
    this.promptText?.setText(`Hint: ${this.round().hint}`);
    this.promptText?.setColor("#8a4b00");
  }

  private drawWorld() {
    const { width, height } = this.scale;
    this.drawClassroomGardenBackground(width, height);

    this.add.text(28, 24, this.gameConfig.chapter, {
      fontFamily: "Inter, Arial",
      fontSize: "30px",
      color: "#12231f",
      fontStyle: "700"
    });

    this.add.text(31, 60, this.actionText(), {
      fontFamily: "Inter, Arial",
      fontSize: "16px",
      color: "#27564d",
      wordWrap: { width: 520 }
    });
  }

  private buildChallenge() {
    this.pieces.forEach((piece) => piece.destroy());
    this.visualObjects.forEach((object) => object.destroy());
    this.floatingTweens.forEach((tween) => tween.stop());
    this.pieces = [];
    this.visualObjects = [];
    this.floatingTweens = [];

    const { width, height } = this.scale;
    const round = this.round();

    this.targetText?.destroy();
    this.targetText = this.add.text(width - 28, 30, `Round ${round.id}/5`, {
      fontFamily: "Inter, Arial",
      fontSize: "22px",
      color: "#12231f",
      align: "right",
      fontStyle: "700"
    }).setOrigin(1, 0);

    this.promptText?.destroy();
    this.promptText = this.add.text(width / 2, this.promptY(), round.prompt, {
      fontFamily: "Inter, Arial",
      fontSize: this.promptSize(round.prompt),
      color: "#12231f",
      fontStyle: "700",
      align: "center",
      wordWrap: { width: this.promptWrapWidth() }
    }).setOrigin(0.5, 0);

    this.drawLiveVisual(round, width / 2, this.visualY());

    const positions = [128, 330, 532, 734];
    Phaser.Utils.Array.Shuffle([...round.options]).forEach((option, index) => {
      const y = this.answerY(height, index);
      this.createAnswerTarget(option, positions[index], y, round.correctOption, index);
    });
  }

  private createAnswerTarget(option: string, x: number, y: number, target: string, index: number) {
    const container = this.add.container(x, y);
    let answered = false;
    const bg = this.answerBase(option, index);

    container.add([bg]);
    if (this.gameConfig.chapterNumber === 6) {
      this.drawAngleOption(container, option);
    } else {
      const label = this.add.text(0, this.answerLabelY(), option, {
        fontFamily: "Inter, Arial",
        fontSize: this.answerSize(option),
        color: this.balloonMode() ? "#ffffff" : "#12231f",
        fontStyle: "700",
        align: "center",
        wordWrap: { width: option.length > 18 ? 150 : 128 }
      }).setOrigin(0.5);
      container.add(label);
    }

    if (this.balloonMode()) {
      container.add(this.add.triangle(0, 58, -10, -8, 10, -8, 0, 10, this.balloonColor(index)));
      container.add(this.add.line(0, 84, 0, -4, 0, 42, 0x64748b, 2));
      this.floatingTweens.push(
        this.tweens.add({
          targets: container,
          y: y - 22,
          duration: 1450 + index * 180,
          yoyo: true,
          repeat: -1,
          ease: "Sine.inOut"
        })
      );
    }

    container.setSize(this.gameConfig.chapterNumber === 6 ? 168 : option.length > 18 ? 176 : 128, 128);
    container.setInteractive({ useHandCursor: true });
    container.on("pointerup", () => {
      if (answered) return;
      answered = true;
      const correct = this.isCorrect(option, target);
      if (this.balloonMode()) this.popBalloon(container, correct);
      const accuracy = correct ? Math.max(70, 100 - this.hintsUsed * 8) : Math.max(30, 58 - this.hintsUsed * 6);
      this.handleChoice(correct, accuracy, target, option);
      if (!correct) this.time.delayedCall(320, () => { answered = false; });
    });

    this.pieces.push(container);
  }

  private handleChoice(correct: boolean, accuracy: number, target: string, option: string) {
    this.promptText?.setText(correct ? "Correct!" : "Try again. Tap another answer.");
    this.promptText?.setColor(correct ? "#0f766e" : "#8a4b00");

    if (!correct) {
      this.cameras.main.shake(120, 0.003);
      return;
    }

    this.time.delayedCall(430, () => {
      if (this.currentRoundIndex < 4) {
        this.currentRoundIndex += 1;
        this.buildChallenge();
        return;
      }
      emitRecipeResult({ level: this.activeLevel, accuracy, hintsUsed: this.hintsUsed, target, selected: option });
    });
  }

  private drawLiveVisual(round: GameRound, x: number, y: number) {
    switch (this.gameConfig.chapterNumber) {
      case 1:
        this.drawNoCenterVisual();
        break;
      case 2:
        this.drawGroupCrates(x, y, round.visualParts);
        break;
      case 3:
        this.drawBalloonSky(x, y);
        break;
      case 4:
        this.drawRulerGame(x, y);
        break;
      case 5:
        this.drawPerimeterTrack(x, y, round);
        break;
      case 6:
        this.drawNoCenterVisual();
        break;
      case 7:
        this.drawNoCenterVisual();
        break;
      case 8:
        this.drawBoundaryActivity(x, y, round);
        break;
      case 9:
        this.drawRouteMap(x, y);
        break;
      case 10:
        this.drawNoCenterVisual();
        break;
      case 11:
        this.drawWaterTank(x, y, round);
        break;
      case 12:
        this.drawClockRace(x, y);
        break;
      case 13:
        this.drawFractionGame(x, y, round);
        break;
      case 14:
        this.drawNoCenterVisual();
        break;
      case 15:
        this.drawSymmetryGuide(x, y, round);
        break;
      case 16:
        this.drawPatternTiles(x, y, round);
        break;
      case 17:
        this.drawRobotSafety(x, y);
        break;
      case 18:
        this.drawNoCenterVisual();
        break;
      default:
        this.drawGroupCrates(x, y, round.visualParts);
    }
  }

  private drawRocketLaunch(x: number, y: number) {
    this.remember(
      this.add.rectangle(x, y + 62, 220, 20, 0x334155).setStrokeStyle(3, 0x0f172a),
      this.add.triangle(x, y - 56, -38, 34, 38, 34, 0, -34, palette.purple).setStrokeStyle(3, 0x4c1d95),
      this.add.rectangle(x, y + 3, 62, 84, palette.white).setStrokeStyle(4, palette.sky),
      this.add.circle(x, y - 10, 13, 0x38bdf8).setStrokeStyle(2, 0x075985),
      this.add.triangle(x - 36, y + 38, -24, 24, 8, 12, 0, -16, palette.mango),
      this.add.triangle(x + 36, y + 38, 24, 24, -8, 12, 0, -16, palette.mango)
    );
  }

  private drawGroupCrates(x: number, y: number, count: number) {
    const total = Math.min(10, Math.max(4, count));
    for (let i = 0; i < total; i += 1) {
      this.remember(this.add.rectangle(x - 126 + (i % 5) * 62, y - 24 + Math.floor(i / 5) * 54, 44, 38, 0xd9a441).setStrokeStyle(3, 0x8d5524));
    }
  }

  private drawBalloonSky(x: number, y: number) {
    this.remember(
      this.add.ellipse(x - 180, y - 56, 118, 38, 0xe0f2fe, 0.9),
      this.add.ellipse(x + 170, y - 72, 140, 46, 0xe0f2fe, 0.9),
      this.add.ellipse(x - 10, y - 34, 110, 34, 0xe0f2fe, 0.8),
      this.add.text(x, y + 6, "Tap a flying balloon", { fontSize: "20px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5)
    );
  }

  private drawRulerGame(x: number, y: number) {
    this.remember(this.add.rectangle(x, y, 245, 44, 0xfacc15).setStrokeStyle(4, 0x92400e));
    for (let i = 0; i < 10; i += 1) this.remember(this.add.line(x - 108 + i * 24, y, 0, -20, 0, 20, 0x92400e, 2));
  }

  private drawClassroomGardenBackground(width: number, height: number) {
    this.add.rectangle(width / 2, height / 2, width, height, 0xf8fbff);
    this.add.rectangle(width / 2, height - 47, width, 94, 0xd9f7e8);
    this.add.rectangle(width / 2, height - 13, width, 26, 0x8dcc9d);

    this.add.circle(724, 84, 36, 0xffd166, 0.85);
    this.add.circle(724, 84, 26, 0xfff1a8, 0.95);
    this.add.ellipse(116, 102, 118, 34, 0xdff4ff, 0.9);
    this.add.ellipse(170, 92, 96, 30, 0xeaf9ff, 0.9);
    this.add.ellipse(644, 138, 104, 32, 0xe5f7ff, 0.85);
    this.add.ellipse(692, 128, 86, 26, 0xf0fbff, 0.9);

    this.add.triangle(74, height - 88, -72, 0, 72, 0, 0, -74, 0xbee7c4, 0.7);
    this.add.triangle(162, height - 88, -92, 0, 92, 0, 0, -96, 0xa7ddba, 0.65);
    this.add.triangle(792, height - 88, -86, 0, 86, 0, 0, -82, 0xb8e7cc, 0.7);

    for (let i = 0; i < 9; i += 1) {
      const x = 34 + i * 94;
      this.add.rectangle(x, height - 54, 28, 42, 0xf8d68a, 0.75).setStrokeStyle(2, 0xd6a449, 0.55);
      this.add.circle(x, height - 84, 13, 0x79c66b, 0.8);
    }
  }

  private drawPerimeterTrack(x: number, y: number, round: GameRound) {
    if (round.prompt.includes("Square")) {
      const side = this.squareSide(round);
      this.remember(
        this.add.rectangle(x, y, 128, 128, 0xecfdf5).setStrokeStyle(8, palette.leaf),
        this.add.rectangle(x, y, 92, 92, 0xcff5d9, 0.58),
        this.add.text(x, y - 88, side, { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x, y + 88, side, { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x - 92, y, side, { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x + 92, y, side, { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x, y + 4, "garden", { fontSize: "20px", color: "#17635b", fontStyle: "700" }).setOrigin(0.5)
      );
      return;
    }
    if (round.prompt.includes("Pentagon")) {
      this.drawRegularBoundaryShape(x, y, 5);
      return;
    }
    if (round.prompt.includes("Hexagon")) {
      this.drawRegularBoundaryShape(x, y, 6);
      return;
    }
    if (round.prompt.includes("Octagon")) {
      this.drawRegularBoundaryShape(x, y, 8);
      return;
    }
    const [longSide, shortSide] = this.rectangleSides(round);
    this.remember(
      this.add.rectangle(x, y, 188, 102, 0xecfdf5).setStrokeStyle(8, palette.leaf),
      this.add.rectangle(x, y, 144, 62, 0xcff5d9, 0.55),
      this.add.text(x, y - 72, longSide, { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
      this.add.text(x, y + 72, longSide, { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
      this.add.text(x - 116, y, shortSide, { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
      this.add.text(x + 116, y, shortSide, { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
      this.add.circle(x - 70, y - 18, 8, palette.mango),
      this.add.circle(x + 42, y + 24, 8, 0x22c55e)
    );
  }

  private drawAngleGuide(x: number, y: number) {
    this.remember(
      this.add.line(x - 34, y + 28, 0, 0, 0, -70, palette.leaf, 7),
      this.add.line(x - 34, y + 28, 0, 0, 70, 0, palette.leaf, 7),
      this.add.text(x + 42, y - 18, "right angle", { fontSize: "20px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5)
    );
  }

  private drawShapeShelf(x: number, y: number) {
    this.remember(
      this.add.triangle(x - 92, y + 10, -30, 30, 30, 30, 0, -30, palette.mango).setStrokeStyle(3, 0x92400e),
      this.add.circle(x, y + 12, 31, palette.purple).setStrokeStyle(3, 0x4c1d95),
      this.add.rectangle(x + 92, y + 12, 66, 42, 0x22c55e).setStrokeStyle(3, 0x166534)
    );
  }

  private drawBugBoundary(x: number, y: number) {
    this.remember(
      this.add.line(x, y, -110, 42, -52, -48, palette.sky, 8),
      this.add.line(x, y, -52, -48, 22, -48, palette.sky, 8),
      this.add.line(x, y, 22, -48, 105, 10, palette.sky, 8),
      this.add.line(x, y, 105, 10, 24, 56, palette.sky, 8),
      this.add.line(x, y, 24, 56, -110, 42, palette.sky, 8),
      this.add.circle(x - 110, y + 42, 12, palette.mango)
    );
  }

  private drawBoundaryActivity(x: number, y: number, round: GameRound) {
    const graphics = this.add.graphics();
    graphics.lineStyle(8, palette.leaf, 1);
    graphics.fillStyle(0xecfdf5, 0.85);

    if (round.correctOption === "8 m") {
      graphics.fillRoundedRect(x - 72, y - 72, 144, 144, 8);
      graphics.strokeRoundedRect(x - 72, y - 72, 144, 144, 8);
      this.remember(
        graphics,
        this.add.text(x, y - 96, "2 m", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x + 98, y, "2 m", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x, y + 96, "2 m", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x - 98, y, "2 m", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.circle(x - 72, y - 72, 11, palette.mango),
        this.add.triangle(x + 72, y - 72, -14, -10, -14, 10, 12, 0, palette.mango)
      );
      return;
    }

    if (round.correctOption === "14 m") {
      graphics.fillRoundedRect(x - 96, y - 62, 192, 124, 8);
      graphics.strokeRoundedRect(x - 96, y - 62, 192, 124, 8);
      this.remember(
        graphics,
        this.add.text(x, y - 86, "4 m", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x + 122, y, "3 m", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x, y + 86, "4 m", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.text(x - 122, y, "3 m", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5),
        this.add.circle(x - 96, y - 62, 11, palette.mango),
        this.add.triangle(x + 96, y - 62, -14, -10, -14, 10, 12, 0, palette.mango)
      );
      return;
    }

    const sideValues =
      round.correctOption === "23 m"
        ? ["6 m", "4 m", "6 m", "4 m", "3 m"]
        : round.correctOption === "30 m"
          ? ["8 m", "3 m", "2 m", "3 m", "8 m", "6 m"]
          : ["5 m", "2 m", "5 m", "2 m", "3 m"];
    const points =
      sideValues.length === 6
        ? [
            new Phaser.Math.Vector2(x - 124, y + 44),
            new Phaser.Math.Vector2(x - 86, y - 48),
            new Phaser.Math.Vector2(x - 22, y - 62),
            new Phaser.Math.Vector2(x + 78, y - 42),
            new Phaser.Math.Vector2(x + 124, y + 14),
            new Phaser.Math.Vector2(x + 42, y + 68)
          ]
        : [
            new Phaser.Math.Vector2(x - 118, y + 50),
            new Phaser.Math.Vector2(x - 76, y - 54),
            new Phaser.Math.Vector2(x + 8, y - 54),
            new Phaser.Math.Vector2(x + 108, y + 8),
            new Phaser.Math.Vector2(x + 44, y + 62)
          ];
    graphics.beginPath();
    graphics.moveTo(points[0].x, points[0].y);
    points.slice(1).forEach((point) => graphics.lineTo(point.x, point.y));
    graphics.closePath();
    graphics.fillPath();
    graphics.strokePath();
    this.remember(
      graphics,
      ...this.boundarySideLabels(points, sideValues),
      this.add.circle(points[0].x, points[0].y, 11, palette.mango)
    );
  }

  private drawRouteMap(x: number, y: number) {
    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        this.remember(this.add.circle(x - 70 + col * 70, y - 40 + row * 40, 12, 0xdbeafe).setStrokeStyle(3, palette.sky));
      }
    }
    this.remember(
      this.add.triangle(x + 95, y + 50, -14, 14, 14, 14, 0, -14, palette.leaf),
      this.add.text(x, y + 70, "N", { fontSize: "24px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5)
    );
  }

  private drawBalanceScale(x: number, y: number) {
    this.remember(
      this.add.line(x, y - 16, -94, 0, 94, 0, palette.ink, 5),
      this.add.line(x, y - 16, 0, -42, 0, 58, palette.ink, 5),
      this.add.circle(x - 86, y + 34, 34, 0xfef3c7).setStrokeStyle(4, 0x92400e),
      this.add.circle(x + 86, y + 34, 34, 0xfef3c7).setStrokeStyle(4, 0x92400e),
      this.add.circle(x, y - 16, 8, palette.mango)
    );
  }

  private drawWaterTank(x: number, y: number, round: GameRound) {
    this.remember(this.add.rectangle(x, y + 2, 104, 128, 0xe0f2fe, 0.45).setStrokeStyle(5, 0x0369a1));
    const waterHeight = Math.max(16, (round.filledParts / round.visualParts) * 106);
    this.remember(this.add.rectangle(x, y + 55 - waterHeight / 2, 86, waterHeight, 0x38bdf8, 0.78));
  }

  private drawClockRace(x: number, y: number) {
    const face = this.add.circle(x, y, 64, palette.white).setStrokeStyle(6, palette.ink);
    const hands = this.add.graphics();
    hands.lineStyle(5, palette.ink, 1);
    hands.beginPath();
    hands.moveTo(x, y);
    hands.lineTo(x, y + 44);
    hands.moveTo(x, y);
    hands.lineTo(x + 34, y - 20);
    hands.strokePath();
    hands.fillStyle(palette.mango, 1);
    hands.fillCircle(x, y, 6);

    this.remember(
      face,
      hands,
      this.add.rectangle(x, y + 82, 170, 18, palette.leaf).setStrokeStyle(2, 0x064e3b)
    );
  }

  private drawFractionGame(x: number, y: number, round: GameRound) {
    for (let i = 0; i < round.visualParts; i += 1) {
      this.remember(this.add.rectangle(x - 94 + i * (188 / round.visualParts), y, Math.max(16, 150 / round.visualParts), 54, i < round.filledParts ? palette.leaf : 0xd6f2e5).setStrokeStyle(3, 0x0f766e));
    }
  }

  private drawNumberHop(x: number, y: number) {
    this.remember(this.add.line(x, y + 14, -132, 0, 132, 0, 0x38bdf8, 10));
    [0, 1, 2, 3].forEach((index) => this.remember(this.add.circle(x - 96 + index * 64, y + (index % 2 ? 24 : -6), 24, 0xfef3c7).setStrokeStyle(4, 0x8d5524)));
  }

  private drawSymmetryGuide(x: number, y: number, round: GameRound) {
    if (round.correctOption === "Yes") {
      this.remember(
        this.add.line(x, y, 0, -54, 0, 54, palette.sky, 5),
        this.add.rectangle(x - 42, y, 58, 58, 0xfef3c7).setStrokeStyle(4, 0x8d5524),
        this.add.rectangle(x + 42, y, 58, 58, 0xfef3c7).setStrokeStyle(4, 0x8d5524)
      );
      return;
    }
    this.remember(this.add.text(x, y, "Look for equal halves", { fontSize: "22px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5));
  }

  private drawPatternTiles(x: number, y: number, round: GameRound) {
    const total = Math.min(6, round.visualParts);
    for (let i = 0; i < total; i += 1) {
      const colors = [palette.sky, palette.mango, palette.purple, palette.leaf];
      this.remember(this.add.rectangle(x - (total - 1) * 30 + i * 60, y, 40, 40, colors[i % colors.length]).setStrokeStyle(3, 0x475569));
    }
    this.remember(this.add.text(x, y + 58, "Choose the missing tile", { fontSize: "18px", color: "#0f766e", fontStyle: "700" }).setOrigin(0.5));
  }

  private drawRobotSafety(x: number, y: number) {
    this.remember(
      this.add.rectangle(x, y, 142, 94, 0xe0f2fe).setStrokeStyle(5, palette.leaf),
      this.add.circle(x - 32, y - 18, 8, palette.ink),
      this.add.circle(x + 32, y - 18, 8, palette.ink),
      this.add.rectangle(x, y + 24, 78, 10, palette.leaf),
      this.add.circle(x - 72, y + 54, 15, palette.leaf),
      this.add.circle(x + 72, y + 54, 15, palette.mango)
    );
  }

  private drawFortTrip(x: number, y: number) {
    this.remember(
      this.add.rectangle(x, y + 32, 210, 62, 0xd9a441).setStrokeStyle(5, 0x8d5524),
      this.add.rectangle(x - 70, y - 26, 48, 82, 0xd9a441).setStrokeStyle(5, 0x8d5524),
      this.add.rectangle(x + 70, y - 26, 48, 82, 0xd9a441).setStrokeStyle(5, 0x8d5524),
      this.add.circle(x, y + 58, 16, 0x8d5524)
    );
  }

  private drawAngleOption(container: Phaser.GameObjects.Container, option: string) {
    const key = option.toLowerCase();
    const graphics = this.add.graphics();
    const vx = -16;
    const vy = 22;
    let endX = 44;
    let endY = 22;

    if (key.includes("right")) {
      endX = -16;
      endY = -38;
    } else if (key.includes("small")) {
      endX = 42;
      endY = 2;
    } else if (key.includes("wide")) {
      endX = -54;
      endY = -28;
    } else if (key.includes("straight")) {
      endX = -58;
      endY = 22;
    }

    graphics.lineStyle(7, palette.leaf, 1);
    graphics.beginPath();
    graphics.moveTo(vx, vy);
    graphics.lineTo(44, vy);
    graphics.moveTo(vx, vy);
    graphics.lineTo(endX, endY);
    graphics.strokePath();
    graphics.fillStyle(palette.mango, 1);
    graphics.fillCircle(vx, vy, 7);

    if (key.includes("right")) {
      graphics.lineStyle(4, palette.mango, 1);
      graphics.strokeRect(vx, vy - 22, 22, 22);
    } else if (key.includes("straight")) {
      graphics.lineStyle(4, palette.mango, 1);
      graphics.beginPath();
      graphics.arc(vx, vy, 24, Math.PI, 0, true);
      graphics.strokePath();
    } else {
      const endAngle = Phaser.Math.Angle.Between(vx, vy, endX, endY);
      graphics.lineStyle(4, palette.mango, 1);
      graphics.beginPath();
      graphics.arc(vx, vy, 24, endAngle, 0, false);
      graphics.strokePath();
    }

    container.add(graphics);
  }

  private sideLabel(start: Phaser.Math.Vector2, end: Phaser.Math.Vector2, text: string, offsetX: number, offsetY: number) {
    const midX = (start.x + end.x) / 2 + offsetX;
    const midY = (start.y + end.y) / 2 + offsetY;
    return this.add.text(midX, midY, text, {
      fontSize: "18px",
      color: "#0f766e",
      fontStyle: "700"
    }).setOrigin(0.5);
  }

  private squareSide(round: GameRound) {
    const match = round.prompt.match(/Square side (\d+) m/i);
    return `${match?.[1] ?? "4"} m`;
  }

  private rectangleSides(round: GameRound) {
    const match = round.prompt.match(/Rectangle sides (\d+) m and (\d+) m/i);
    return [`${match?.[1] ?? "6"} m`, `${match?.[2] ?? "3"} m`];
  }

  private drawRegularBoundaryShape(x: number, y: number, sides: number) {
    const radius = sides === 8 ? 60 : 64;
    const startAngle = sides % 2 === 0 ? -Math.PI / 2 + Math.PI / sides : -Math.PI / 2;
    const points = Array.from({ length: sides }, (_, index) => {
      const angle = startAngle + (index * Math.PI * 2) / sides;
      return new Phaser.Math.Vector2(x + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
    });

    const shape = this.add.graphics();
    shape.fillStyle(0xecfdf5, 1);
    shape.lineStyle(8, palette.leaf, 1);
    shape.beginPath();
    shape.moveTo(points[0].x, points[0].y);
    points.slice(1).forEach((point) => shape.lineTo(point.x, point.y));
    shape.closePath();
    shape.fillPath();
    shape.strokePath();
    this.remember(shape);
  }

  private boundarySideLabels(points: Phaser.Math.Vector2[], labels: string[]) {
    const offsets = labels.length === 6
      ? [
          new Phaser.Math.Vector2(-24, -6),
          new Phaser.Math.Vector2(-6, -24),
          new Phaser.Math.Vector2(10, -22),
          new Phaser.Math.Vector2(24, -8),
          new Phaser.Math.Vector2(22, 16),
          new Phaser.Math.Vector2(0, 34)
        ]
      : [
          new Phaser.Math.Vector2(-24, -4),
          new Phaser.Math.Vector2(0, -24),
          new Phaser.Math.Vector2(22, -8),
          new Phaser.Math.Vector2(22, 14),
          new Phaser.Math.Vector2(0, 34)
        ];

    return labels.map((label, index) => {
      const start = points[index];
      const end = points[(index + 1) % points.length];
      const offset = offsets[index];
      return this.add.text((start.x + end.x) / 2 + offset.x, (start.y + end.y) / 2 + offset.y, label, {
        fontSize: "16px",
        color: "#0f766e",
        fontStyle: "700"
      }).setOrigin(0.5);
    });
  }

  private drawShapeOption(container: Phaser.GameObjects.Container, option: string) {
    const key = option.toLowerCase();
    if (key.includes("triangle")) {
      container.add(this.add.triangle(0, -36, -26, 12, 26, 12, 0, -32, palette.mango).setStrokeStyle(3, 0x92400e));
      return;
    }
    if (key.includes("square")) {
      container.add(this.add.rectangle(0, -36, 42, 42, palette.sky).setStrokeStyle(3, 0x075985));
      return;
    }
    if (key.includes("rectangle")) {
      container.add(this.add.rectangle(0, -36, 64, 36, 0x22c55e).setStrokeStyle(3, 0x166534));
      return;
    }
    if (key.includes("circle")) {
      container.add(this.add.circle(0, -36, 24, palette.purple).setStrokeStyle(3, 0x4c1d95));
      return;
    }
    if (key.includes("pentagon")) {
      container.add(this.add.polygon(0, -36, "0 -28 27 -8 17 23 -17 23 -27 -8", 0x8b5cf6).setStrokeStyle(3, 0x5b21b6));
    }
  }

  private answerBase(option: string, index: number) {
    if (this.balloonMode()) {
      return this.add.ellipse(0, -6, option.length > 16 ? 174 : 144, 116, this.balloonColor(index)).setStrokeStyle(5, 0xffffff);
    }

    if (this.gameConfig.chapterNumber === 16) {
      return this.add.rectangle(0, 0, option.length > 12 ? 170 : 138, 88, 0xffffff).setStrokeStyle(6, palette.leaf);
    }

    if (this.gameConfig.chapterNumber === 14) {
      return this.add.circle(0, 0, 64, 0xffffff).setStrokeStyle(6, this.optionColor());
    }

    if (this.gameConfig.chapterNumber === 6) {
      return this.add.ellipse(0, 0, 152, 112, 0xffffff).setStrokeStyle(6, palette.leaf);
    }

    return this.add.ellipse(0, 0, option.length > 18 ? 184 : 152, 104, 0xffffff).setStrokeStyle(6, this.optionColor());
  }

  private actionText() {
    switch (this.gameConfig.chapterNumber) {
      case 1:
        return "Tap the correct answer.";
      case 3:
        return "Tap the correct balloon.";
      case 16:
        return "Tap the missing tile.";
      case 9:
        return "Tap the route answer.";
      case 14:
        return "Tap the safe number.";
      default:
        return "Tap the correct answer.";
    }
  }

  private promptY() {
    return this.gameConfig.chapterNumber === 5 ? 108 : 118;
  }

  private visualY() {
    return this.gameConfig.chapterNumber === 5 ? 302 : 286;
  }

  private answerY(height: number, index: number) {
    if (this.balloonMode()) return this.balloonY(index);
    if (this.noCenterVisualMode()) return 320;
    return this.gameConfig.chapterNumber === 5 ? height - 84 : height - 104;
  }

  private promptWrapWidth() {
    return this.gameConfig.chapterNumber === 5 ? 600 : 650;
  }

  private promptSize(prompt: string) {
    if (this.gameConfig.chapterNumber === 5) {
      if (prompt.length > 48) return "22px";
      return "25px";
    }
    if (prompt.length > 62) return "20px";
    if (prompt.length > 44) return "23px";
    return "28px";
  }

  private answerSize(option: string) {
    if (option.length > 30) return "11px";
    if (option.length > 22) return "13px";
    if (option.length > 15) return "15px";
    if (option.length > 10) return "18px";
    if (option.length > 7) return "22px";
    return "28px";
  }

  private answerLabelY() {
    return 0;
  }

  private balloonMode() {
    return this.gameConfig.chapterNumber === 3;
  }

  private optionColor() {
    const colors = [palette.sky, palette.leaf, palette.mango, palette.purple, 0x0891b2, 0x84cc16];
    return colors[(this.gameConfig.chapterNumber - 1) % colors.length];
  }

  private balloonColor(seed: number) {
    const colors = [0xf59e0b, 0x0ea5e9, 0x7c3aed, 0x22c55e];
    return colors[seed % colors.length];
  }

  private balloonY(index: number) {
    return [384, 334, 372, 318][index] ?? 360;
  }

  private popBalloon(container: Phaser.GameObjects.Container, correct: boolean) {
    if (!correct) return;
    this.floatingTweens.forEach((tween) => {
      if (tween.targets.includes(container)) tween.stop();
    });
    this.tweens.add({
      targets: container,
      scaleX: 1.28,
      scaleY: 1.28,
      alpha: 0,
      duration: 180,
      ease: "Quad.easeOut"
    });
  }

  private drawNoCenterVisual() {
    return;
  }

  private noCenterVisualMode() {
    return [1, 6, 7, 10, 14, 18].includes(this.gameConfig.chapterNumber);
  }

  private isCorrect(option: string, target: string) {
    if (option === target) return true;
    return this.sameFractionValue(option, target);
  }

  private sameFractionValue(option: string, target: string) {
    const parseFraction = (value: string) => {
      const match = value.match(/^(\d+)\/(\d+)$/);
      if (!match) return null;
      return Number(match[1]) / Number(match[2]);
    };
    const optionValue = parseFraction(option);
    const targetValue = parseFraction(target);
    return optionValue !== null && targetValue !== null && Math.abs(optionValue - targetValue) < 0.001;
  }

  private round() {
    return this.gameConfig.rounds[this.currentRoundIndex] ?? this.gameConfig.rounds[0];
  }

  private remember(...objects: Phaser.GameObjects.GameObject[]) {
    this.visualObjects.push(...objects);
  }
}
