export const gameEvents = new EventTarget();

export interface RecipeResultDetail {
  level: number;
  accuracy: number;
  hintsUsed: number;
  target: string;
  selected: string;
}

export const emitRecipeResult = (detail: RecipeResultDetail) => {
  gameEvents.dispatchEvent(new CustomEvent<RecipeResultDetail>("recipe-result", { detail }));
};
