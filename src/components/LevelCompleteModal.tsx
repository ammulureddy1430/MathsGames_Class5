import { CheckCircle2 } from "lucide-react";
import { useGameStore } from "../store/gameStore";

export function LevelCompleteModal() {
  const completed = useGameStore((state) => state.stats.levelsCompleted);
  const setActiveLevel = useGameStore((state) => state.setActiveLevel);
  const last = completed[completed.length - 1];

  if (!last) return null;

  return (
    <section className="rounded-lg border border-pehchaan-leaf/30 bg-pehchaan-mint p-4">
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <CheckCircle2 className="h-5 w-5 text-pehchaan-leaf" aria-hidden />
        Game Complete
      </div>
      <p className="mt-2 text-sm text-slate-700">Game {last} is complete. Pick another game from the library when ready.</p>
      <button
        type="button"
        onClick={() => setActiveLevel(Math.min(50, last + 1))}
        className="mt-3 rounded-lg bg-pehchaan-leaf px-4 py-2 text-sm font-bold text-white"
      >
        Next Game
      </button>
    </section>
  );
}
