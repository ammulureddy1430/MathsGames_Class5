import { ShoppingBag } from "lucide-react";
import { useGameStore } from "../store/gameStore";

export function ShopPanel() {
  const reward = useGameStore((state) => state.reward);
  const stats = useGameStore((state) => state.stats);

  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <ShoppingBag className="h-5 w-5 text-pehchaan-mango" aria-hidden />
        Kitchen Shop
      </div>
      <p className="mt-2 text-sm text-slate-700">Spend practice coins on boosts in the full PEHCHAAN economy. Demo boost grants a starter chest.</p>
      <button
        type="button"
        disabled={stats.coins < 10}
        onClick={() => reward(-10, 0, 1)}
        className="mt-3 w-full rounded-lg bg-pehchaan-ruby px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Trade 10 Coins for 1 Gem
      </button>
    </section>
  );
}
