import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import {
  fetchMealDetails,
  getMealMatchesByCuisine,
  getMealMatchesByConstraint,
} from '../services/mealDb';
import { mealDbQueryKeys } from '../constants/queryKeys';
import type { MealDetails, QuerySnapshot } from '../types/recipe';
import type { SearchParams } from './types';
import { QUERY_STALE_TIME, SEARCH_MESSAGES } from '../constants/app';

/*
 * Fetching less details for the search matches allows for a faster search.
 * We only fetch the full details of the final chosen meal.
 */
export function useRecipeSearch() {
  const queryClient = useQueryClient();

  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [recommendedMeal, setRecommendedMeal] = useState<MealDetails | null>(null);
  const [lastSearchQuery, setLastSearchQuery] = useState<QuerySnapshot | null>(null);

  async function searchRecipe(params: SearchParams) {
    const { selectedCuisine, ingredientOrCategory, currentSearchValue } = params;
    const cuisineQuery = selectedCuisine.trim();
    const constraintQuery = currentSearchValue.trim();

    setSearchError(null);
    setIsSearching(true);

    try {
      if (!cuisineQuery || !constraintQuery) {
        setRecommendedMeal(null);
        setLastSearchQuery(null);
        return false;
      }

      const [filterMatches, cuisineMatches] = await Promise.all([
        queryClient.fetchQuery({
          queryKey: mealDbQueryKeys.matchesByConstraint(ingredientOrCategory, constraintQuery),
          queryFn: () => getMealMatchesByConstraint(ingredientOrCategory, constraintQuery),
          staleTime: QUERY_STALE_TIME,
        }),
        queryClient.fetchQuery({
          queryKey: mealDbQueryKeys.matchesByCuisine(cuisineQuery),
          queryFn: () => getMealMatchesByCuisine(cuisineQuery),
          staleTime: QUERY_STALE_TIME,
        }),
      ]);

      if (!filterMatches.length || !cuisineMatches.length) {
        setRecommendedMeal(null);
        setLastSearchQuery(null);
        return false;
      }

      const cuisineIds = new Set(cuisineMatches.map((meal) => meal.idMeal));
      const availableMatches = filterMatches.filter((match) => cuisineIds.has(match.idMeal));

      if (!availableMatches.length) {
        setRecommendedMeal(null);
        setLastSearchQuery(null);
        return false;
      }

      const chosen = availableMatches[Math.floor(Math.random() * availableMatches.length)];
      const details = await queryClient.fetchQuery({
        queryKey: mealDbQueryKeys.mealDetails(chosen.idMeal),
        queryFn: () => fetchMealDetails(chosen.idMeal),
        staleTime: QUERY_STALE_TIME,
      });

      if (!details) {
        setRecommendedMeal(null);
        setLastSearchQuery(null);
        setSearchError(SEARCH_MESSAGES.detailsLoadError);
        return false;
      }

      setRecommendedMeal(details);
      setLastSearchQuery({
        cuisine: cuisineQuery,
        mode: ingredientOrCategory,
        value: constraintQuery,
      });

      return true;
    } catch {
      setRecommendedMeal(null);
      setLastSearchQuery(null);
      setSearchError(SEARCH_MESSAGES.networkError);
      return false;
    } finally {
      setIsSearching(false);
    }
  }

  async function selectPreviewMeal(mealId: string) {
    setSearchError(null);

    try {
      const details = await queryClient.fetchQuery({
        queryKey: mealDbQueryKeys.mealDetails(mealId),
        queryFn: () => fetchMealDetails(mealId),
        staleTime: QUERY_STALE_TIME,
      });

      if (!details) {
        setRecommendedMeal(null);
        setLastSearchQuery(null);
        setSearchError(SEARCH_MESSAGES.detailsLoadError);
        return false;
      }

      setRecommendedMeal(details);
      setLastSearchQuery(null);
      return true;
    } catch {
      setRecommendedMeal(null);
      setLastSearchQuery(null);
      setSearchError(SEARCH_MESSAGES.networkError);
      return false;
    }
  }

  return {
    isSearching,
    searchError,
    recommendedMeal,
    lastSearchQuery,
    searchRecipe,
    selectPreviewMeal,
  };
}
