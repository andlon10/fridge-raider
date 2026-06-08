import type { IngredientOrCategory } from '../types/recipe';

export const mealDbQueryKeys = {
  meta: ['mealdb', 'meta'] as const,
  matchesByConstraint: (ingredientOrCategory: IngredientOrCategory, currentSearchValue: string) =>
    [
      'mealdb',
      'matches',
      'constraint',
      ingredientOrCategory,
      currentSearchValue.trim().toLowerCase(),
    ] as const,
  matchesByCuisine: (cuisine: string) =>
    ['mealdb', 'matches', 'cuisine', cuisine.trim().toLowerCase()] as const,
  searchPreview: (cuisine: string, ingredientOrCategory: IngredientOrCategory, term: string) =>
    [
      'mealdb',
      'search-preview',
      cuisine.trim().toLowerCase(),
      ingredientOrCategory,
      term.trim().toLowerCase(),
    ] as const,
  mealDetails: (mealId: string) => ['mealdb', 'meal', mealId] as const,
};
