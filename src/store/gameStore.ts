import { create } from "zustand";
import { appendAnalytics, defaultStats, loadStats, saveStats } from "../services/storage";
import type { PlayerStats } from "../types/game";

interface GameStore {
  activeLevel: number;
  selectedArea: string;
  guidedMode: boolean;
  voiceEnabled: boolean;
  stats: PlayerStats;
  setActiveLevel: (level: number) => void;
  setSelectedArea: (area: string) => void;
  toggleGuidedMode: () => void;
  toggleVoice: () => void;
  completeLevel: (level: number, accuracy: number, hintsUsed: number) => void;
  reward: (coins: number, stars: number, gems?: number) => void;
  useHint: () => void;
  resetProgress: () => void;
  track: (event: string, payload?: Record<string, string | number | boolean>) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  activeLevel: 1,
  selectedArea: "Millet Market",
  guidedMode: false,
  voiceEnabled: true,
  stats: loadStats(),
  setActiveLevel: (level) => {
    set({ activeLevel: level });
    get().track("level_selected", { level });
  },
  setSelectedArea: (area) => set({ selectedArea: area }),
  toggleGuidedMode: () => {
    set((state) => ({ guidedMode: !state.guidedMode }));
    get().track("guided_mode_toggled", { enabled: get().guidedMode });
  },
  toggleVoice: () => {
    set((state) => ({ voiceEnabled: !state.voiceEnabled }));
    get().track("voice_toggled", { enabled: get().voiceEnabled });
  },
  completeLevel: (level, accuracy, hintsUsed) => {
    set((state) => {
      const completed = new Set(state.stats.levelsCompleted);
      completed.add(level);
      const masteryGain = accuracy >= 90 ? 14 : accuracy >= 70 ? 9 : 5;
      const nextStats: PlayerStats = {
        ...state.stats,
        coins: state.stats.coins + 30 + Math.round(accuracy / 10),
        stars: state.stats.stars + (accuracy >= 80 ? 3 : accuracy >= 55 ? 2 : 1),
        gems: state.stats.gems + (level % 5 === 0 ? 1 : 0),
        hintsUsed: state.stats.hintsUsed + hintsUsed,
        accuracy: Math.round((state.stats.accuracy + accuracy) / 2),
        levelsCompleted: [...completed].sort((a, b) => a - b),
        mastery: {
          ...state.stats.mastery,
          "fraction-representation": Math.min(100, state.stats.mastery["fraction-representation"] + masteryGain),
          "equivalent-fractions": Math.min(100, state.stats.mastery["equivalent-fractions"] + (level > 8 ? masteryGain : 4)),
          "fraction-comparison": Math.min(100, state.stats.mastery["fraction-comparison"] + (level > 20 ? masteryGain : 3)),
          "real-world-fractions": Math.min(100, state.stats.mastery["real-world-fractions"] + 6)
        },
        badges: level % 10 === 0 ? [...new Set([...state.stats.badges, `boss-gate-${level}`])] : state.stats.badges,
        pets: level === 20 ? [...new Set([...state.stats.pets, "Lassi"])] : state.stats.pets
      };
      saveStats(nextStats);
      return { stats: nextStats };
    });
    get().track("level_completed", { level, accuracy, hintsUsed });
  },
  reward: (coins, stars, gems = 0) => {
    set((state) => {
      const nextStats = {
        ...state.stats,
        coins: state.stats.coins + coins,
        stars: state.stats.stars + stars,
        gems: state.stats.gems + gems
      };
      saveStats(nextStats);
      return { stats: nextStats };
    });
  },
  useHint: () => {
    set((state) => {
      const nextStats = { ...state.stats, hintsUsed: state.stats.hintsUsed + 1 };
      saveStats(nextStats);
      return { stats: nextStats };
    });
    get().track("hint_used", { level: get().activeLevel });
  },
  resetProgress: () => {
    saveStats(defaultStats);
    set({ stats: defaultStats, activeLevel: 1 });
    get().track("progress_reset");
  },
  track: (event, payload = {}) => {
    appendAnalytics({ event, payload });
  }
}));

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}
