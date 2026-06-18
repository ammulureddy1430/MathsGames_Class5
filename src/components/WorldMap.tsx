import { Map } from "lucide-react";
import { levels } from "../data/chapterConfig";
import { useGameStore } from "../store/gameStore";

const areas = [...new Set(levels.map((level) => level.area))];

export function WorldMap() {
  const selectedArea = useGameStore((state) => state.selectedArea);
  const setSelectedArea = useGameStore((state) => state.setSelectedArea);
  const setActiveLevel = useGameStore((state) => state.setActiveLevel);
  const stats = useGameStore((state) => state.stats);

  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <Map className="h-5 w-5 text-pehchaan-sky" aria-hidden />
        World Map
      </div>
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-5">
        {areas.map((area, index) => (
          <button
            key={area}
            type="button"
            onClick={() => {
              setSelectedArea(area);
              setActiveLevel(index * 10 + 1);
            }}
            className={`rounded-lg border px-3 py-3 text-left text-sm font-bold ${
              selectedArea === area ? "border-pehchaan-leaf bg-pehchaan-mint text-pehchaan-ink" : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            {area}
            <span className="mt-1 block text-xs font-semibold text-slate-500">
              {stats.levelsCompleted.filter((level) => levels[level - 1]?.area === area).length}/10 restored
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
