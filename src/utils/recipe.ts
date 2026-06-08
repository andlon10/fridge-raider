import type { IngredientOrCategory } from '../types/recipe';

export function readableQuery(ingredientOrCategory: IngredientOrCategory, value: string): string {
  return ingredientOrCategory === 'ingredient' ? `Ingredient: ${value}` : `Category: ${value}`;
}

export function getIngredientSuggestions(
  ingredients: string[],
  ingredientQuery: string,
  limit = 5,
): string[] {
  const term = ingredientQuery.trim().toLowerCase();
  if (!term) {
    return [];
  }

  return ingredients
    .filter((ingredient) => ingredient.toLowerCase().includes(term))
    .slice(0, limit);
}
