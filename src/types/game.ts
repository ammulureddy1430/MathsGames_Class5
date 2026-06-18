export type ChapterId =
  | "bigger-numbers"
  | "multiply-divide"
  | "smart-tables"
  | "lengths"
  | "boundaries-1"
  | "angles"
  | "shapes"
  | "boundaries-2"
  | "maps-routes"
  | "weight"
  | "capacity"
  | "time"
  | "fractions"
  | "factors-multiples"
  | "symmetry"
  | "patterns"
  | "ai-literacy"
  | "golconda";

export type DifficultyBand = "Beginner" | "Intermediate" | "Advanced" | "Mastery";

export interface FractionRecipe {
  id: string;
  name: string;
  targetNumerator: number;
  targetDenominator: number;
  ingredients: string[];
  storyPrompt: string;
  equivalentOptions: string[];
}

export interface GameLevel {
  id: number;
  title: string;
  area: string;
  band: DifficultyBand;
  concept: string;
  mechanic: string;
  mission: string;
  reward: string;
  estimatedMinutes: number;
  recipe: FractionRecipe;
}

export interface BossBattle {
  id: number;
  name: string;
  unlockedAtLevel: number;
  mechanic: string;
  learningFocus: string;
  winCondition: string;
  reward: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  reward: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PlayerStats {
  coins: number;
  gems: number;
  stars: number;
  hintsUsed: number;
  accuracy: number;
  levelsCompleted: number[];
  mastery: Record<string, number>;
  pets: string[];
  badges: string[];
}

export interface AnalyticsEvent {
  id: string;
  event: string;
  timestamp: number;
  payload: Record<string, string | number | boolean>;
}

export interface ChapterConfig {
  id: ChapterId;
  chapterNumber: number;
  name: string;
  gameName: string;
  genre: string;
  story: string;
  mission: string;
  learningObjectives: string[];
  scertOutcomes: string[];
  concepts: string[];
  cognitiveSkills: string[];
  gameplayLoop: string[];
  levels: GameLevel[];
  bossBattles: BossBattle[];
  dailyMissions: Mission[];
  weeklyMissions: Mission[];
  achievements: Achievement[];
}
