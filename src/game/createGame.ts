import Phaser from "phaser";
import type { PlayableGame } from "../data/gameLibrary";
import { FractionKitchenScene } from "./scenes/FractionKitchenScene";

export const createGame = (parent: HTMLDivElement, level: number, gameConfig: PlayableGame) =>
  new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width: 860,
    height: 560,
    backgroundColor: "#f6f2ea",
    scene: [FractionKitchenScene],
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH
    },
    input: {
      activePointers: 3
    },
    physics: {
      default: "arcade"
    },
    callbacks: {
      postBoot: (game) => {
        game.scene.start("FractionKitchenScene", { level, gameConfig });
      }
    }
  });
