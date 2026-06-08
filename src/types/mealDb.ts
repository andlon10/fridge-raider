export type MealDbListResponse<T> = {
  meals: T[] | null;
};

export type MealDbAreaItem = {
  strArea: string;
};

export type MealDbCategoryItem = {
  strCategory: string;
};

export type MealDbIngredientItem = {
  strIngredient: string;
};

export type MealDbDetailsItem = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strArea: string;
  strCategory: string;
  strInstructions: string;
  strSource: string | null;
  strYoutube: string | null;
};
