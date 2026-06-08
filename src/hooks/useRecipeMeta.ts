import { useSuspenseQuery } from '@tanstack/react-query';

import { mealDbQueryKeys } from '../constants/queryKeys';
import { fetchMealFilterOptions } from '../services/mealDb';
import { QUERY_STALE_TIME } from '../constants/app';

export function useRecipeMeta() {
  const metaQuery = useSuspenseQuery({
    queryKey: mealDbQueryKeys.meta,
    queryFn: fetchMealFilterOptions,
    staleTime: QUERY_STALE_TIME,
  });

  return {
    cuisines: metaQuery.data.cuisines,
    categories: metaQuery.data.categories,
    ingredients: metaQuery.data.ingredients,
  };
}
