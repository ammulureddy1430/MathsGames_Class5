import { useState } from "react";
import { ArrowLeft, BookOpen, CheckCircle2, Lightbulb, Play, RotateCcw, Sparkles, Star } from "lucide-react";
import { GameContainer } from "./components/GameContainer";
import { gameLibrary, type PlayableGame } from "./data/gameLibrary";
import type { RecipeResultDetail } from "./game/events";
import { playTone } from "./services/audio";
import { useGameStore } from "./store/gameStore";

interface CompletionReward {
  accuracy: number;
  coins: number;
  stars: number;
}

const starsForAccuracy = (accuracy: number) => (accuracy >= 80 ? 3 : accuracy >= 55 ? 2 : 1);
const coinsForAccuracy = (accuracy: number) => 30 + Math.round(accuracy / 10);

function GameLibrary({ onPlay }: { onPlay: (game: PlayableGame) => void }) {
  const completedGames = useGameStore((state) => state.stats.levelsCompleted);

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
      <section className="mb-5 overflow-hidden rounded-lg border border-black/10 bg-white shadow-soft">
        <div className="grid gap-5 p-5 lg:grid-cols-[1fr_260px] lg:items-center">
          <div>
            <h2 className="mt-1 text-3xl font-black text-pehchaan-ink sm:text-4xl">Tap And Play</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-pehchaan-mint px-3 py-2 text-sm font-bold text-pehchaan-leaf">
                <BookOpen className="h-4 w-4" aria-hidden />
                18 topics
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-2 text-sm font-bold text-sky-800">
                <Sparkles className="h-4 w-4" aria-hidden />
                Tap answers
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-pehchaan-leaf p-4 text-white shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-cyan-100">
              <Sparkles className="h-5 w-5" aria-hidden />
              Progress
            </div>
            <p className="mt-3 text-2xl font-black">{completedGames.length}/18 done</p>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-black/10 bg-white shadow-soft">
        {gameLibrary.map((game) => {
          const completed = completedGames.includes(game.chapterNumber);

          return (
            <article key={game.id} className="grid gap-4 border-b border-slate-100 p-4 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pehchaan-leaf text-sm font-black text-white shadow-sm">
                  {completed ? <CheckCircle2 className="h-6 w-6" aria-label="Done" /> : String(game.chapterNumber).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wide text-teal-700">
                      {String(game.chapterNumber).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-black leading-tight text-pehchaan-ink sm:text-2xl">{game.chapter}</h3>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {game.concepts.slice(0, 3).map((concept) => (
                      <span key={concept} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onPlay(game)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-pehchaan-leaf px-5 py-3 font-bold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-200"
              >
                <Play className="h-4 w-4" aria-hidden />
                Start
              </button>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<"library" | "game">("library");
  const [selectedGame, setSelectedGame] = useState<PlayableGame>(gameLibrary[0]);
  const [gameRunId, setGameRunId] = useState(1);
  const [completion, setCompletion] = useState<CompletionReward | null>(null);
  const setActiveLevel = useGameStore((state) => state.setActiveLevel);
  const setSelectedArea = useGameStore((state) => state.setSelectedArea);
  const resetProgress = useGameStore((state) => state.resetProgress);
  const track = useGameStore((state) => state.track);
  const useHint = useGameStore((state) => state.useHint);

  const playGame = (game: PlayableGame) => {
    setSelectedGame(game);
    setCompletion(null);
    setGameRunId((runId) => runId + 1);
    setActiveLevel(game.chapterNumber);
    setSelectedArea(game.area);
    track("game_play_clicked", { gameId: game.id, chapterNumber: game.chapterNumber });
    setScreen("game");
  };

  const completeGame = (detail: RecipeResultDetail) => {
    setCompletion({
      accuracy: detail.accuracy,
      coins: coinsForAccuracy(detail.accuracy),
      stars: starsForAccuracy(detail.accuracy)
    });
  };

  const replayGame = () => {
    setCompletion(null);
    setGameRunId((runId) => runId + 1);
  };

  const showHint = () => {
    useHint();
    playTone("hint");
    window.dispatchEvent(new Event("fraction-feast:hint"));
  };

  return (
    <main className="math-park-page min-h-screen">
      <header className="border-b border-black/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-pehchaan-leaf">PEHCHAAN Class 5 Mathematics</p>
            <h1 className="mt-1 text-3xl font-black text-pehchaan-ink">
              {screen === "library" ? "" : selectedGame.chapter}
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            {screen === "game" ? (
              <button
                type="button"
                onClick={() => setScreen("library")}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-pehchaan-ink shadow-sm"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Topics
              </button>
            ) : null}
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-pehchaan-ink shadow-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Reset
            </button>
          </div>
        </div>
      </header>

      {screen === "library" ? <GameLibrary onPlay={playGame} /> : null}

      {screen === "game" ? (
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <GameContainer key={`${selectedGame.id}-${gameRunId}`} gameConfig={selectedGame} onComplete={completeGame} />

          {completion ? (
            <section className="mt-4 rounded-lg border border-amber-200 bg-white p-5 text-center shadow-soft">
              <p className="text-sm font-bold uppercase tracking-wide text-pehchaan-leaf">Complete</p>
              <h2 className="mt-1 text-2xl font-black text-pehchaan-ink">You earned {completion.stars} stars</h2>
              <div className="mt-3 flex justify-center gap-2" aria-label={`${completion.stars} stars earned`}>
                {[1, 2, 3].map((star) => (
                  <Star
                    key={star}
                    className={`h-10 w-10 ${star <= completion.stars ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
                    aria-hidden
                  />
                ))}
              </div>
              <p className="mt-3 text-sm font-bold text-slate-700">
                Accuracy {completion.accuracy}% - +{completion.coins} coins
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={replayGame}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-pehchaan-mango px-5 py-3 font-bold text-white shadow-sm"
                >
                  <RotateCcw className="h-5 w-5" aria-hidden />
                  Try Again
                </button>
                <button
                  type="button"
                  onClick={() => setScreen("library")}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-pehchaan-leaf px-5 py-3 font-bold text-white shadow-sm"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden />
                  Back to Topics
                </button>
              </div>
            </section>
          ) : null}

          {!completion ? (
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={showHint}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-pehchaan-mango px-5 py-3 font-bold text-white shadow-sm"
              >
                <Lightbulb className="h-5 w-5" aria-hidden />
                Hint
              </button>
              <button
                type="button"
                onClick={() => setScreen("library")}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-pehchaan-leaf px-5 py-3 font-bold text-white shadow-sm"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden />
                Back to Topics
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </main>
  );
}
