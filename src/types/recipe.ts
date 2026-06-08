export type Step = 1 | 2;
export type IngredientOrCategory = 'ingredient' | 'category';
export type Rating = 'like' | 'dislike';

export type SearchFilterOption = {
  mode: IngredientOrCategory;
  value: string;
  label: string;
};

export type MealSummary = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

export type MealDetails = {
  id: string;
  title: string;
  image: string;
  area: string;
  category: string;
  instructions: string;
  recipeUrl: string | null;
};

export type QuerySnapshot = {
  cuisine: string;
  mode: IngredientOrCategory;
  value: string;
};

export type HistoryItem = {
  id: string;
  recipeId: string;
  title: string;
  image: string;
  timestamp: string;
  query: QuerySnapshot;
  rating: Rating;
};

export type RatingStats = {
  likes: number;
  dislikes: number;
};
