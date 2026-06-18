import { Lightbulb } from "lucide-react";
import { playTone } from "../services/audio";
import { useGameStore } from "../store/gameStore";

export function HintPopup() {
  const useHint = useGameStore((state) => state.useHint);
  const guided = useGameStore((state) => state.guidedMode);
  const toggleGuidedMode = useGameStore((state) => state.toggleGuidedMode);

  const requestHint = () => {
    useHint();
    playTone("hint");
    window.dispatchEvent(new Event("fraction-feast:hint"));
  };

  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-bold text-pehchaan-ink">
          <Lightbulb className="h-5 w-5 text-pehchaan-mango" aria-hidden />
          Guided Learning
        </div>
        <button
          type="button"
          onClick={toggleGuidedMode}
          className={`h-8 rounded-full px-3 text-sm font-bold ${guided ? "bg-pehchaan-leaf text-white" : "bg-slate-100 text-slate-700"}`}
        >
          {guided ? "On" : "Off"}
        </button>
      </div>
      <p className="mt-2 text-sm text-slate-700">Visual hints reduce the pace and pulse the model without giving away every move.</p>
      <button
        type="button"
        onClick={requestHint}
        className="mt-3 w-full rounded-lg bg-pehchaan-mango px-4 py-3 font-bold text-white"
      >
        Show Visual Hint
      </button>
    </section>
  );
}
