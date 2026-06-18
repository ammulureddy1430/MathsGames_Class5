import { motion } from "framer-motion";
import { Gift } from "lucide-react";
import { useGameStore } from "../store/gameStore";

export function RewardPopup() {
  const stats = useGameStore((state) => state.stats);
  const last = stats.levelsCompleted[stats.levelsCompleted.length - 1];
  if (!last) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-lg border border-pehchaan-mango/40 bg-amber-50 p-4"
    >
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <Gift className="h-5 w-5 text-pehchaan-mango" aria-hidden />
        Game {last} rewards banked
      </div>
      <p className="mt-1 text-sm text-slate-700">Coins, stars, and mastery growth were saved to localStorage.</p>
    </motion.div>
  );
}
