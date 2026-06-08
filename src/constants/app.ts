export const HISTORY_STORAGE_KEY = 'recipe-history-v1';
export const RATING_STATS_STORAGE_KEY = 'recipe-rating-stats-v1';
export const MEALDB_API_BASE = 'https://www.themealdb.com/api/json/v1/1';

export const QUERY_STALE_TIME = 1000 * 60 * 15;

export const SEARCH_MESSAGES = {
  missingInput: 'Please choose a cuisine and a filter before searching.',
  noMatches: 'No recipes matched this cuisine with the selected filter. Try another combination.',
  detailsLoadError: 'Could not load recipe details right now. Please try again.',
  networkError: 'Could not reach TheMealDB right now. Please try again.',
} as const;

export const IMAGE_PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="%23f4efe6"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23755f46" font-family="Verdana" font-size="24">No image available</text></svg>';
