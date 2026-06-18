import type { BossBattle, ChapterConfig, DifficultyBand, GameLevel, Mission } from "../types/game";

const areas = [
  "Millet Market",
  "Spice Street",
  "Tank Bund Kitchen",
  "Charminar Bakery",
  "Golconda Feast Hall"
];

const recipes = [
  ["Dosa Batter", 1, 2, ["rice", "dal"], "The village breakfast stall needs exactly half a pot of batter."],
  ["Fruit Chaat", 1, 3, ["banana", "guava", "pomegranate"], "Share a fruit bowl equally for three explorers."],
  ["Jowar Roti Mix", 2, 3, ["flour", "water", "salt"], "Make a soft mix where two parts are jowar."],
  ["Mango Lassi", 3, 4, ["curd", "mango", "ice"], "Fill three quarters of the cooler before the parade starts."],
  ["Festival Laddu Tray", 4, 5, ["gram flour", "ghee", "jaggery"], "Pack four fifths of a tray for the first bus."],
  ["Trail Snack Box", 5, 6, ["peanuts", "chana", "raisins"], "Balance five sixths of the box with energy snacks."],
  ["Fort Picnic Plate", 2, 5, ["idli", "chutney", "fruit"], "Prepare two fifths of the plate for the history guide."],
  ["Rainbow Halwa", 3, 8, ["carrot", "milk", "nuts"], "Tint three eighths of the pan before it cools."],
  ["Garden Sandwich", 5, 8, ["bread", "cucumber", "tomato"], "Stack five eighths of the sandwich with vegetables."],
  ["River Lemonade", 7, 10, ["lemons", "water", "mint"], "Serve seven tenths of the barrel to the boat crew."]
] as const;

const bandFor = (level: number): DifficultyBand => {
  if (level <= 10) return "Beginner";
  if (level <= 25) return "Intermediate";
  if (level <= 40) return "Advanced";
  return "Mastery";
};

const mechanicFor = (level: number) => {
  const mechanics = [
    "Tap matching fraction tiles into recipe bowls",
    "Sort equivalent ingredient cards onto the same tray",
    "Build serving plates from visual fraction slices",
    "Navigate pantry routes using fraction clues",
    "Craft combo recipes by comparing fraction sizes",
    "Trade ingredients with villagers using fair-share logic"
  ];
  return mechanics[level % mechanics.length];
};

export const levels: GameLevel[] = Array.from({ length: 50 }, (_, index) => {
  const level = index + 1;
  const recipe = recipes[index % recipes.length];
  const denominatorBoost = Math.floor(index / recipes.length);
  const denominator = recipe[2] + denominatorBoost;
  const numerator = Math.min(recipe[1] + Math.floor(denominatorBoost / 2), denominator - 1);

  return {
    id: level,
    title: `Level ${level}: ${recipe[0]} Rescue`,
    area: areas[index % areas.length],
    band: bandFor(level),
    concept:
      level < 11
        ? "Recognising fractions as equal parts"
        : level < 26
          ? "Equivalent fractions and fair shares"
          : level < 41
            ? "Comparing unlike fractions with models"
            : "Strategic fraction planning across recipes",
    mechanic: mechanicFor(level),
    mission: `Help the ${areas[index % areas.length]} crew prepare ${numerator}/${denominator} of ${recipe[0].toLowerCase()} before customers arrive.`,
    reward: level % 5 === 0 ? "Treasure chest and pet snack" : "Coins, stars, and sticker shard",
    estimatedMinutes: level < 11 ? 4 : level < 26 ? 6 : level < 41 ? 8 : 10,
    recipe: {
      id: `recipe-${level}`,
      name: recipe[0],
      targetNumerator: numerator,
      targetDenominator: denominator,
      ingredients: [...recipe[3]],
      storyPrompt: recipe[4],
      equivalentOptions: [
        `${numerator}/${denominator}`,
        `${numerator * 2}/${denominator * 2}`,
        `${Math.max(1, numerator - 1)}/${denominator}`,
        `${Math.min(denominator, numerator + 1)}/${denominator}`
      ]
    }
  };
});

export const bossBattles: BossBattle[] = [
  {
    id: 1,
    name: "Fraction Pirate King",
    unlockedAtLevel: 10,
    mechanic: "Repair a feast ship by placing equivalent fraction sails.",
    learningFocus: "Equivalent fractions",
    winCondition: "Power all four sails with matching values before the tide timer ends.",
    reward: "Captain's Compass badge and 80 coins"
  },
  {
    id: 2,
    name: "Halwa Heat Spirit",
    unlockedAtLevel: 20,
    mechanic: "Control pan heat by comparing fraction bars.",
    learningFocus: "Greater than, less than, equal to",
    winCondition: "Keep five pans in the green zone for three rounds.",
    reward: "Golden Ladle sticker and Mango pet"
  },
  {
    id: 3,
    name: "Recipe Mirror Sage",
    unlockedAtLevel: 30,
    mechanic: "Reflect split plates to complete missing fractional parts.",
    learningFocus: "Parts of a whole",
    winCondition: "Complete six mirrored plates with no more than two hints.",
    reward: "Symmetry Apron badge and 120 coins"
  },
  {
    id: 4,
    name: "Market Clock Guardian",
    unlockedAtLevel: 40,
    mechanic: "Schedule deliveries using fraction-of-an-hour routes.",
    learningFocus: "Fractions in real contexts",
    winCondition: "Deliver all feast crates before the bazaar closes.",
    reward: "Time Tiffin chest and 4 gems"
  },
  {
    id: 5,
    name: "Golconda Feast Guardian",
    unlockedAtLevel: 50,
    mechanic: "Plan a full banquet by combining, comparing, and trading fractions.",
    learningFocus: "Fraction strategy mastery",
    winCondition: "Serve eight guests with fair portions and balanced leftovers.",
    reward: "Fort Master badge, Ruby pet, and 10 gems"
  }
];

const dailyVerbs = ["Serve", "Build", "Trade", "Pack", "Balance", "Discover"];

export const dailyMissions: Mission[] = Array.from({ length: 30 }, (_, index) => ({
  id: `daily-${index + 1}`,
  title: `${dailyVerbs[index % dailyVerbs.length]} ${index + 2} Fraction Orders`,
  description: `Complete ${Math.min(6, index + 2)} kitchen actions with visual fraction models and use no more than ${Math.max(1, 4 - (index % 4))} hints.`,
  reward: index % 7 === 0 ? "Mystery sticker and 2 gems" : "25 coins and 1 star"
}));

export const weeklyMissions: Mission[] = Array.from({ length: 20 }, (_, index) => ({
  id: `weekly-${index + 1}`,
  title: `Festival Week ${index + 1}`,
  description: `Clear ${5 + (index % 6)} levels, win one remix challenge, and improve mastery in ${index % 2 === 0 ? "equivalent fractions" : "fraction comparison"}.`,
  reward: index % 5 === 0 ? "Pet egg, badge, and 150 coins" : "Treasure chest and 75 coins"
}));

export const fractionChapter: ChapterConfig = {
  id: "fractions",
  chapterNumber: 13,
  name: "Fractions",
  gameName: "Fraction Feast Fort",
  genre: "Cooking puzzle adventure with resource management",
  story:
    "A joyful food festival is opening across Telangana, but the recipe scrolls have been split into fractions. Players travel from market stalls to Golconda Fort, restoring recipes by building fair shares, comparing portions, and discovering equivalent fractions through cooking challenges.",
  mission:
    "Restore every festival kitchen, earn trust from villagers, collect recipe pets, and prepare the final Golconda banquet.",
  learningObjectives: [
    "Represent fractions visually as equal parts of a whole",
    "Identify and create equivalent fractions",
    "Compare fractions using area, set, and number-line models",
    "Apply fractions to sharing, cooking, trading, and route-planning scenarios",
    "Explain choices through guided visual feedback instead of rote answers"
  ],
  scertOutcomes: [
    "Uses fractions in real-life sharing situations",
    "Represents fractional parts through drawings, objects, and number forms",
    "Compares simple fractions using visual reasoning",
    "Recognises equivalent fractional values in multiple representations"
  ],
  concepts: ["Fractions", "Equivalent fractions", "Comparing fractions", "Fair sharing"],
  cognitiveSkills: [
    "Observation",
    "Logical Thinking",
    "Problem Solving",
    "Pattern Recognition",
    "Spatial Reasoning",
    "Critical Thinking",
    "Strategic Thinking"
  ],
  gameplayLoop: [
    "Explore a lively food-festival map",
    "Collect ingredients from stalls and pantry routes",
    "Solve fraction cooking challenges through tap, match, sort, and build actions",
    "Earn stars, coins, gems, stickers, and pet snacks",
    "Upgrade kitchen tools and helper pets",
    "Unlock new areas, boss kitchens, and remix missions",
    "Repeat with adaptive challenge tuning"
  ],
  levels,
  bossBattles,
  dailyMissions,
  weeklyMissions,
  achievements: [
    {
      id: "first-feast",
      title: "First Feast",
      description: "Complete the first recipe without rushing.",
      icon: "ChefHat"
    },
    {
      id: "equivalent-explorer",
      title: "Equivalent Explorer",
      description: "Match five equivalent portions in a row.",
      icon: "Sparkles"
    },
    {
      id: "hint-wise",
      title: "Hint Wise",
      description: "Use guided mode and then solve independently.",
      icon: "Lightbulb"
    },
    {
      id: "fort-master",
      title: "Fort Master",
      description: "Win the Golconda Feast Guardian battle.",
      icon: "Trophy"
    }
  ]
};
