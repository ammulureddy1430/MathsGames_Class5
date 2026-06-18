import { Gem, Star, Trophy, WalletCards } from "lucide-react";
import { useGameStore } from "../store/gameStore";

export function ScoreBoard() {
  const stats = useGameStore((state) => state.stats);
  const items = [
    { icon: Star, label: "Stars", value: stats.stars, color: "text-pehchaan-mango" },
    { icon: WalletCards, label: "Coins", value: stats.coins, color: "text-pehchaan-leaf" },
    { icon: Gem, label: "Gems", value: stats.gems, color: "text-pehchaan-sky" },
    { icon: Trophy, label: "Badges", value: stats.badges.length, color: "text-pehchaan-sky" }
  ];

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-lg border border-black/10 bg-white p-3">
          <div className="flex items-center gap-2">
            <item.icon className={`h-5 w-5 ${item.color}`} aria-hidden />
            <span className="text-sm font-semibold text-slate-600">{item.label}</span>
          </div>
          <div className="mt-2 text-2xl font-bold text-pehchaan-ink">{item.value}</div>
        </div>
      ))}
    </section>
  );
}
