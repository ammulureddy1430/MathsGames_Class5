# PEHCHAAN Class 5 Mathematics Game Generator Output

## 1. Game Concept

Game Name: Fraction Feast Fort
Genre: Cooking puzzle adventure with resource management
Selected Chapter: Telangana SCERT Class 5 Mathematics, Chapter 13: Fractions

Fraction Feast Fort turns fractions into festival cooking, ingredient trading, and banquet planning. Children drag visual portions, build plates, compare fair shares, and unlock Telangana-inspired kitchens on a world map.

## 2. Storyline

The food festival recipe scrolls have been split into fractional pieces. Chef Tara guides the player from market stalls to Golconda Fort, restoring recipes and serving villagers with fair portions.

## 3. Learning Objectives

- Represent fractions as equal parts of a whole
- Recognize equivalent fractions through visual models
- Compare fractions in practical contexts
- Apply fraction thinking to cooking, sharing, trading, and planning
- Build confidence through safe failure and guided feedback

## 4. Curriculum Mapping

- Telangana SCERT Class 5 Chapter 13: Fractions
- Outcomes: fair sharing, visual representation, comparison, equivalent values, real-world usage
- Skills: observation, spatial reasoning, logical thinking, problem solving, pattern recognition, strategic thinking

## 5. Gameplay Flow

Explore, collect ingredients, solve a cooking challenge, earn rewards, upgrade tools or pets, unlock a new kitchen, and repeat with adaptive difficulty.

## 6. UI Screens

- World Map
- Phaser Game Container
- ScoreBoard
- Mission Tracker
- Inventory
- Shop
- Pet Collection
- Achievement Panel
- Boss Battle Panel
- Level Complete Modal
- Analytics and Mastery Panel

## 7. Level Design

The implementation generates 50 levels in `src/data/chapterConfig.ts`.

- Levels 1-10: Beginner, recognizing fractions as equal parts
- Levels 11-25: Intermediate, equivalent fractions and fair shares
- Levels 26-40: Advanced, comparing unlike fractions with models
- Levels 41-50: Mastery, strategic planning across multiple recipes

## 8. Boss Battles

- Fraction Pirate King
- Halwa Heat Spirit
- Recipe Mirror Sage
- Market Clock Guardian
- Golconda Feast Guardian

## 9. Asset List

Characters: Chef Tara, villagers, explorers, robots for future chapters
Educational assets: numbers, shapes, fractions, maps, clocks, angles, measuring tools
Rewards: coins, stars, gems, stickers, badges, chests
Environments: villages, forests, markets, rivers, cities, forts, factories, laboratories
Audio: click tones, success tones, voice instructions, celebration tones

## 10. Analytics Events

Stored in localStorage:

- `level_selected`
- `phaser_scene_started`
- `hint_used`
- `guided_mode_toggled`
- `voice_toggled`
- `level_completed`
- `progress_reset`

## 11. Database Schema

See `src/data/schema.ts` for tables:

- users
- progress
- levels
- rewards
- achievements
- analytics
- inventory
- missions
- pets

## 12. Folder Structure

```text
src/
  components/
  data/
  game/
    scenes/
  hooks/
  services/
  store/
  styles/
  types/
docs/
public/
```

## 13. JSON Structure

`src/data/schema.ts` defines the reusable chapter JSON structure. `src/data/chapterConfig.ts` is the first populated chapter implementation.

## 14. Reward Logic

Completion grants coins, 1-3 stars, mastery growth, gems on milestone levels, badges at boss gates, and pets on special milestones.

## 15. Adaptive Learning Logic

If the player struggles, visual hints pulse the fraction model, guided mode can be enabled, and future content can reduce denominator size or timing pressure. If the player succeeds, the config supports harder recipes, secret missions, boss remixes, and bonus rewards.

## 16. Source Code

The complete React, TypeScript, Phaser, Zustand, Framer Motion, Howler, TailwindCSS implementation is in `src/`.

## 17. Deployment Instructions

```bash
npm install
npm run dev
npm run build
npm run preview
```

Deploy the `dist/` folder to PEHCHAAN static hosting or wrap it as a micro-frontend. For Classes 6-10, add new chapter config files matching `ChapterConfig` and register them in a route or chapter selector.
