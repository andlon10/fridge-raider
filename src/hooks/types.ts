import type { IngredientOrCategory, QuerySnapshot, Rating } from '../types/recipe';

export type AddHistoryEntryInput = {
  recipeId: string;
  title: string;
  image: string;
  query: QuerySnapshot;
  rating: Rating;
};

export type SearchParams = {
  selectedCuisine: string;
  ingredientOrCategory: IngredientOrCategory;
  currentSearchValue: string;
};
