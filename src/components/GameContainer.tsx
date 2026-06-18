import { useEffect, useRef } from "react";
import type Phaser from "phaser";
import type { PlayableGame } from "../data/gameLibrary";
import { createGame } from "../game/createGame";
import { gameEvents, type RecipeResultDetail } from "../game/events";
import { playTone } from "../services/audio";
import { useGameStore } from "../store/gameStore";

interface GameContainerProps {
  gameConfig: PlayableGame;
  onComplete?: (detail: RecipeResultDetail) => void;
}

export function GameContainer({ gameConfig, onComplete }: GameContainerProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const activeLevel = useGameStore((state) => state.activeLevel);
  const completeLevel = useGameStore((state) => state.completeLevel);
  const track = useGameStore((state) => state.track);

  useEffect(() => {
    if (!hostRef.current) return;
    gameRef.current?.destroy(true);
    gameRef.current = createGame(hostRef.current, activeLevel, gameConfig);
    track("phaser_scene_started", { level: activeLevel, gameId: gameConfig.id });

    return () => {
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
  }, [activeLevel, gameConfig, track]);

  useEffect(() => {
    const onResult = (event: Event) => {
      const detail = (event as CustomEvent<RecipeResultDetail>).detail;
      completeLevel(detail.level, detail.accuracy, detail.hintsUsed);
      playTone("level");
      onComplete?.(detail);
    };
    gameEvents.addEventListener("recipe-result", onResult);
    return () => gameEvents.removeEventListener("recipe-result", onResult);
  }, [completeLevel, onComplete]);

  useEffect(() => {
    const onHint = () => {
      const scene = gameRef.current?.scene.getScene("FractionKitchenScene") as { showHint?: () => void } | undefined;
      scene?.showHint?.();
    };
    window.addEventListener("fraction-feast:hint", onHint);
    return () => window.removeEventListener("fraction-feast:hint", onHint);
  }, []);

  return <div ref={hostRef} className="game-canvas h-[360px] w-full overflow-hidden rounded-lg bg-pehchaan-stone shadow-soft lg:h-[560px]" />;
}
