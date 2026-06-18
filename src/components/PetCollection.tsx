import { PawPrint } from "lucide-react";
import { useGameStore } from "../store/gameStore";

export function PetCollection() {
  const pets = useGameStore((state) => state.stats.pets);

  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
        <PawPrint className="h-5 w-5 text-pehchaan-sky" aria-hidden />
        Pet Collection
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {pets.map((pet) => (
          <span key={pet} className="rounded-full bg-pehchaan-mint px-3 py-2 text-sm font-bold text-pehchaan-leaf">
            {pet}
          </span>
        ))}
      </div>
    </section>
  );
}
