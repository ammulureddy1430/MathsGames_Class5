import { Backpack } from "lucide-react";
import { useGameStore } from "../store/gameStore";

export function InventoryPanel() {
  const stats = useGameStore((state) => state.stats);
  const items = ["Rice", "Dal", "Mango", "Jowar", "Mint", "Recipe Scroll"];

  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <Backpack className="h-5 w-5 text-pehchaan-leaf" aria-hidden />
        Inventory
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {items.map((item, index) => (
          <div key={item} className="rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700">
            {item}
            <span className="block text-xs text-slate-500">x{Math.max(1, Math.floor((stats.coins + index * 7) / 30))}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
