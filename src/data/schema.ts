export const databaseSchema = {
  users: ["id", "display_name", "language", "voice_enabled", "guided_mode", "created_at"],
  progress: ["user_id", "chapter_id", "level_id", "status", "stars", "completed_at"],
  levels: ["id", "chapter_id", "difficulty_band", "concept", "mission_json", "reward_json"],
  rewards: ["id", "user_id", "type", "amount", "source", "created_at"],
  achievements: ["id", "user_id", "achievement_key", "unlocked_at"],
  analytics: ["id", "user_id", "event", "payload_json", "created_at"],
  inventory: ["id", "user_id", "item_key", "item_type", "quantity"],
  missions: ["id", "user_id", "mission_key", "status", "progress", "reward_claimed"],
  pets: ["id", "user_id", "pet_key", "level", "equipped"]
};

export const jsonContentSchema = {
  chapter: {
    id: "string",
    classLevel: "number",
    language: "en | te",
    gameName: "string",
    genre: "string",
    learningObjectives: ["string"],
    scertOutcomes: ["string"],
    levels: [
      {
        id: "number",
        band: "Beginner | Intermediate | Advanced | Mastery",
        concept: "string",
        mechanic: "tap | match | sort | build | navigate | simulate | trade",
        mission: "string",
        recipe: {
          targetNumerator: "number",
          targetDenominator: "number",
          ingredients: ["string"],
          equivalentOptions: ["string"]
        },
        rewards: ["coin | star | gem | badge | pet | sticker"]
      }
    ],
    adaptiveRules: {
      struggle: ["visual_hint", "guided_mode", "smaller_denominator", "extra_time"],
      success: ["harder_recipe", "secret_mission", "bonus_reward", "boss_remix"]
    }
  }
};
