import { Shield } from "lucide-react";
import { bossBattles } from "../data/chapterConfig";
import { useGameStore } from "../store/gameStore";

export function BossBattleScreen() {
  const completed = useGameStore((state) => state.stats.levelsCompleted.length);
  const nextBoss = bossBattles.find((boss) => boss.unlockedAtLevel > completed) ?? bossBattles[bossBattles.length - 1];

  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <Shield className="h-5 w-5 text-pehchaan-sky" aria-hidden />
        Boss Battle
      </div>
      <h3 className="mt-3 font-bold text-pehchaan-ink">{nextBoss.name}</h3>
      <p className="mt-1 text-sm text-slate-700">{nextBoss.mechanic}</p>
      <p className="mt-2 text-xs font-bold text-pehchaan-sky">Unlocks at level {nextBoss.unlockedAtLevel}</p>
    </section>
  );
}
