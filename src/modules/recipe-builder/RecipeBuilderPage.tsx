import { Suspense, useDeferredValue, useMemo, useState } from 'react';
import type { SubmitEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSnackbar } from 'notistack';

import { RecipeBuilderHeader } from '../../components/RecipeBuilderHeader.tsx';
import { BuilderErrorBoundary } from './components/BuilderErrorBoundary.tsx';
import { RecipeBuilderSkeleton } from './components/RecipeBuilderSkeleton.tsx';
import { RecommendPanel } from './components/RecommendPanel.tsx';
import { QUERY_STALE_TIME } from '../../constants/app.ts';
import { mealDbQueryKeys } from '../../constants/queryKeys.ts';
import { useRecipeHistory } from '../../hooks/useRecipeHistory.ts';
import { useRecipeMeta } from '../../hooks/useRecipeMeta.ts';
import { useRecipeSearch } from '../../hooks/useRecipeSearch.ts';
import { getPreviewMealsByCuisineAndConstraint } from '../../services/mealDb.ts';
import type { IngredientOrCategory, Rating, SearchFilterOption, Step } from '../../types/recipe.ts';

function RecipeBuilderContent() {
  const { enqueueSnackbar } = useSnackbar();
  const [step, setStep] = useState<Step>(1);
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<SearchFilterOption | null>(null);
  const [filterInput, setFilterInput] = useState('');
  const [currentFeedback, setCurrentFeedback] = useState<Rating | null>(null);
  const [searchEmptyMessage, setSearchEmptyMessage] = useState<string | null>(null);
  const deferredPreviewInput = useDeferredValue(filterInput.trim());

  const { cuisines, categories, ingredients } = useRecipeMeta();
  const {
    isSearching,
    searchError,
    recommendedMeal,
    lastSearchQuery,
    searchRecipe,
    selectPreviewMeal,
  } = useRecipeSearch();
  const { addHistoryEntry, history } = useRecipeHistory();

  const currentIngredientOrCategory: IngredientOrCategory = selectedFilter?.mode ?? 'ingredient';
  const currentSearchValue = selectedFilter?.value ?? '';

  const previewSearchTerm = selectedFilter?.value.trim() || deferredPreviewInput;

  const livePreviewQuery = useQuery({
    queryKey: mealDbQueryKeys.searchPreview(
      selectedCuisine,
      currentIngredientOrCategory,
      previewSearchTerm,
    ),
    queryFn: () =>
      getPreviewMealsByCuisineAndConstraint(
        selectedCuisine,
        currentIngredientOrCategory,
        previewSearchTerm,
      ),
    enabled: step === 2 && selectedCuisine.trim().length > 0 && previewSearchTerm.length > 1,
    staleTime: QUERY_STALE_TIME,
  });
  const savedFeedback = recommendedMeal
    ? (history.find((entry) => entry.recipeId === recommendedMeal.id)?.rating ?? null)
    : null;

  const filterOptions = useMemo(() => {
    const ingredientOptions: SearchFilterOption[] = ingredients.map((value) => ({
      mode: 'ingredient',
      value,
      label: `${value} (Ingredient)`,
    }));
    const categoryOptions: SearchFilterOption[] = categories.map((value) => ({
      mode: 'category',
      value,
      label: `${value} (Category)`,
    }));

    // Remove duplicates as some ingredient and category options have the same name.
    // Filter based on whether an item has been seen or not.
    const seenOptionKeys = new Set<string>();
    return [...ingredientOptions, ...categoryOptions].filter((option) => {
      const key = `${option.mode}:${option.value.toLowerCase()}`;
      if (seenOptionKeys.has(key)) {
        return false;
      }
      seenOptionKeys.add(key);
      return true;
    });
  }, [ingredients, categories]);

  function onSubmitForm(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step === 1) {
      setSearchEmptyMessage(null);
      setStep(2);
      return;
    }

    void runSearch();
  }

  async function runSearch() {
    setSearchEmptyMessage(null);
    const wasSuccessful = await searchRecipe({
      selectedCuisine,
      ingredientOrCategory: currentIngredientOrCategory,
      currentSearchValue,
    });

    if (wasSuccessful) {
      setCurrentFeedback(null);
    } else if (!searchError) {
      setSearchEmptyMessage('No matching recipe found. Try another ingredient or category.');
    }
  }

  function onStoreFeedback(rating: Rating) {
    if (!recommendedMeal || currentFeedback || savedFeedback) {
      return;
    }

    addHistoryEntry({
      recipeId: recommendedMeal.id,
      title: recommendedMeal.title,
      image: recommendedMeal.image,
      query: lastSearchQuery ?? {
        cuisine: selectedCuisine,
        mode: currentIngredientOrCategory,
        value: currentSearchValue,
      },
      rating,
    });

    enqueueSnackbar(`Saved ${recommendedMeal.title} as ${rating}.`, {
      variant: rating === 'like' ? 'success' : 'warning',
    });

    setCurrentFeedback(rating);
  }

  async function onSelectPreviewMeal(mealId: string) {
    setSearchEmptyMessage(null);
    const wasSelected = await selectPreviewMeal(mealId);

    if (wasSelected) {
      setCurrentFeedback(null);
    }
  }

  const isStepOneValid = selectedCuisine.length > 0;
  const isStepTwoValid = selectedFilter !== null;

  return (
    <RecommendPanel
      step={step}
      setStep={setStep}
      cuisines={cuisines}
      filterOptions={filterOptions}
      selectedCuisine={selectedCuisine}
      setSelectedCuisine={setSelectedCuisine}
      selectedFilter={selectedFilter}
      setSelectedFilter={setSelectedFilter}
      filterInput={filterInput}
      setFilterInput={setFilterInput}
      livePreviewMeals={livePreviewQuery.data ?? []}
      isLivePreviewLoading={livePreviewQuery.isFetching}
      showLivePreview={step === 2 && previewSearchTerm.length > 1}
      onSelectPreviewMeal={onSelectPreviewMeal}
      isSearching={isSearching}
      searchError={searchError}
      searchEmptyMessage={searchEmptyMessage}
      recommendedMeal={recommendedMeal}
      lastSearchQuery={lastSearchQuery}
      currentIngredientOrCategory={currentIngredientOrCategory}
      currentSearchValue={currentSearchValue}
      currentFeedback={currentFeedback}
      savedFeedback={savedFeedback}
      isStepOneValid={isStepOneValid}
      isStepTwoValid={isStepTwoValid}
      onSubmitForm={onSubmitForm}
      onLike={() => onStoreFeedback('like')}
      onDislike={() => onStoreFeedback('dislike')}
    />
  );
}

export function RecipeBuilderPage() {
  return (
    <>
      <RecipeBuilderHeader />
      <BuilderErrorBoundary>
        <Suspense fallback={<RecipeBuilderSkeleton />}>
          <RecipeBuilderContent />
        </Suspense>
      </BuilderErrorBoundary>
    </>
  );
}
