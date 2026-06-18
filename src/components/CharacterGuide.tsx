import { Volume2, VolumeX } from "lucide-react";
import type { PlayableGame } from "../data/gameLibrary";
import { speak } from "../hooks/useSpeech";
import { useGameStore } from "../store/gameStore";

export function CharacterGuide({ gameConfig }: { gameConfig: PlayableGame }) {
  const voiceEnabled = useGameStore((state) => state.voiceEnabled);
  const toggleVoice = useGameStore((state) => state.toggleVoice);

  const narrate = () => {
    if (voiceEnabled) speak(`${gameConfig.chapter}. ${gameConfig.mission}. Round one. ${gameConfig.rounds[0].prompt}`);
  };

  return (
    <section className="rounded-lg border border-black/10 bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="grid h-14 w-14 place-items-center rounded-lg bg-pehchaan-mint text-sm font-black text-pehchaan-leaf" aria-hidden>
          CT
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-bold text-pehchaan-ink">PEHCHAAN Guide</h2>
          <p className="mt-1 text-sm leading-6 text-slate-700">{gameConfig.mission}</p>
        </div>
        <button
          type="button"
          onClick={toggleVoice}
          aria-label="Toggle voice narration"
          className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-pehchaan-ink"
        >
          {voiceEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </button>
      </div>
      <button type="button" onClick={narrate} className="mt-3 rounded-lg bg-pehchaan-leaf px-4 py-2 text-sm font-bold text-white">
        Narrate Mission
      </button>
    </section>
  );
}
