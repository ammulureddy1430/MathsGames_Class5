import type { AnalyticsEvent, PlayerStats } from "../types/game";

const STATS_KEY = "pehchaan:fraction-feast:stats";
const ANALYTICS_KEY = "pehchaan:fraction-feast:analytics";

export const defaultStats: PlayerStats = {
  coins: 0,
  gems: 0,
  stars: 0,
  hintsUsed: 0,
  accuracy: 100,
  levelsCompleted: [],
  mastery: {
    "fraction-representation": 0,
    "equivalent-fractions": 0,
    "fraction-comparison": 0,
    "real-world-fractions": 0
  },
  pets: ["Mango"],
  badges: []
};

export const loadStats = (): PlayerStats => {
  const saved = window.localStorage.getItem(STATS_KEY);
  if (!saved) return defaultStats;

  try {
    return { ...defaultStats, ...JSON.parse(saved) } as PlayerStats;
  } catch {
    return defaultStats;
  }
};

export const saveStats = (stats: PlayerStats) => {
  window.localStorage.setItem(STATS_KEY, JSON.stringify(stats));
};

export const loadAnalytics = (): AnalyticsEvent[] => {
  const saved = window.localStorage.getItem(ANALYTICS_KEY);
  if (!saved) return [];

  try {
    return JSON.parse(saved) as AnalyticsEvent[];
  } catch {
    return [];
  }
};

export const appendAnalytics = (event: Omit<AnalyticsEvent, "id" | "timestamp">) => {
  const analytics = loadAnalytics();
  const record: AnalyticsEvent = {
    ...event,
    id: crypto.randomUUID(),
    timestamp: Date.now()
  };
  const next = [...analytics.slice(-199), record];
  window.localStorage.setItem(ANALYTICS_KEY, JSON.stringify(next));
  return record;
};
