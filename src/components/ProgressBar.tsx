import { useGameStore } from "../store/gameStore";

export function ProgressBar() {
  const stats = useGameStore((state) => state.stats);
  const completed = stats.levelsCompleted.length;
  const percentage = Math.round((completed / 18) * 100);

  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-pehchaan-ink">Game Progress</h2>
        <span className="text-sm font-semibold text-pehchaan-leaf">{completed}/18 games</span>
      </div>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-pehchaan-leaf" style={{ width: `${percentage}%` }} />
      </div>
    </section>
  );
}
