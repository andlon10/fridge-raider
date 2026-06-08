import type { IngredientOrCategory, MealDetails, MealSummary } from '../types/recipe';
import type {
  MealDbAreaItem,
  MealDbCategoryItem,
  MealDbDetailsItem,
  MealDbIngredientItem,
  MealDbListResponse,
} from '../types/mealDb';
import { MEALDB_API_BASE } from '../constants/app';
import { uniqueValues } from '../utils/array';

async function fetchRecipes<T>(path: string): Promise<T> {
  const response = await fetch(`${MEALDB_API_BASE}/${path}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return await response.json();
}
export async function fetchMealFilterOptions() {
  const [areasData, categoriesData, ingredientsData] = await Promise.all([
    fetchRecipes<MealDbListResponse<MealDbAreaItem>>('list.php?a=list'), // cuisines or areas
    fetchRecipes<MealDbListResponse<MealDbCategoryItem>>('list.php?c=list'), // categories
    fetchRecipes<MealDbListResponse<MealDbIngredientItem>>('list.php?i=list'), // ingredients
  ]);

  return {
    cuisines: uniqueValues((areasData.meals ?? []).map((item) => item.strArea).filter(Boolean)),
    categories: uniqueValues(
      (categoriesData.meals ?? []).map((item) => item.strCategory).filter(Boolean),
    ),
    ingredients: uniqueValues(
      (ingredientsData.meals ?? []).map((item) => item.strIngredient).filter(Boolean),
    ),
  };
}

export async function getMealMatchesByConstraint(
  ingredientOrCategory: IngredientOrCategory,
  currentSearchValue: string,
): Promise<MealSummary[]> {
  const normalizedValue = currentSearchValue.trim();

  if (!normalizedValue) {
    return [];
  }

  const constraintPath =
    ingredientOrCategory === 'ingredient'
      ? `filter.php?i=${encodeURIComponent(normalizedValue)}`
      : `filter.php?c=${encodeURIComponent(normalizedValue)}`;

  const constraintResult = await fetchRecipes<MealDbListResponse<MealSummary>>(constraintPath);

  return constraintResult.meals ?? [];
}

export async function getMealMatchesByCuisine(cuisine: string): Promise<MealSummary[]> {
  const normalizedCuisine = cuisine.trim();

  if (!normalizedCuisine) {
    return [];
  }

  const areaResult = await fetchRecipes<MealDbListResponse<MealSummary>>(
    `filter.php?a=${encodeURIComponent(normalizedCuisine)}`,
  );

  return areaResult.meals ?? [];
}

export async function searchMealsByName(term: string, cuisine: string): Promise<MealSummary[]> {
  const normalizedTerm = term.trim();
  const normalizedCuisine = cuisine.trim().toLowerCase();

  if (!normalizedTerm || !normalizedCuisine) {
    return [];
  }

  const result = await fetchRecipes<MealDbListResponse<MealDbDetailsItem>>(
    `search.php?s=${encodeURIComponent(normalizedTerm)}`,
  );

  return (result.meals ?? [])
    .filter((meal) => meal.strArea.trim().toLowerCase() === normalizedCuisine)
    .slice(0, 5)
    .map((meal) => ({
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
    }));
}

export async function getPreviewMealsByCuisineAndConstraint(
  cuisine: string,
  ingredientOrCategory: IngredientOrCategory,
  currentSearchValue: string,
): Promise<MealSummary[]> {
  const [filterMatches, cuisineMatches] = await Promise.all([
    getMealMatchesByConstraint(ingredientOrCategory, currentSearchValue),
    getMealMatchesByCuisine(cuisine),
  ]);

  if (!filterMatches.length || !cuisineMatches.length) {
    return [];
  }

  const cuisineIds = new Set(cuisineMatches.map((meal) => meal.idMeal));

  return filterMatches.filter((match) => cuisineIds.has(match.idMeal)).slice(0, 5);
}

export async function fetchMealDetails(mealId: string): Promise<MealDetails | null> {
  const details = await fetchRecipes<MealDbListResponse<MealDbDetailsItem>>(
    `lookup.php?i=${encodeURIComponent(mealId)}`,
  );

  const meal = details.meals?.[0];

  if (!meal) {
    return null;
  }

  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    area: meal.strArea,
    category: meal.strCategory,
    instructions: meal.strInstructions,
    recipeUrl: meal.strSource || meal.strYoutube || null,
  };
}
