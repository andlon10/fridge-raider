import type { SubmitEvent } from 'react';

import type {
  IngredientOrCategory,
  MealDetails,
  MealSummary,
  QuerySnapshot,
  Rating,
  SearchFilterOption,
  Step,
} from '../../../types/recipe';
import { BuilderActions } from './BuilderActions';
import { CuisineStep } from './CuisineStep';
import { FilterStep } from './FilterStep';
import { RecipeCard } from './RecipeCard';

type RecommendPanelProps = {
  step: Step;
  setStep: (step: Step) => void;
  cuisines: string[];
  filterOptions: SearchFilterOption[];
  selectedCuisine: string;
  setSelectedCuisine: (value: string) => void;
  selectedFilter: SearchFilterOption | null;
  setSelectedFilter: (value: SearchFilterOption | null) => void;
  filterInput: string;
  setFilterInput: (value: string) => void;
  livePreviewMeals: MealSummary[];
  isLivePreviewLoading: boolean;
  showLivePreview: boolean;
  onSelectPreviewMeal: (mealId: string) => void;
  isSearching: boolean;
  searchError: string | null;
  searchEmptyMessage: string | null;
  recommendedMeal: MealDetails | null;
  lastSearchQuery: QuerySnapshot | null;
  currentIngredientOrCategory: IngredientOrCategory;
  currentSearchValue: string;
  currentFeedback: Rating | null;
  savedFeedback: Rating | null;
  isStepOneValid: boolean;
  isStepTwoValid: boolean;
  onSubmitForm: (event: SubmitEvent<HTMLFormElement>) => void;
  onLike: () => void;
  onDislike: () => void;
};

export function RecommendPanel({
  step,
  setStep,
  cuisines,
  filterOptions,
  selectedCuisine,
  setSelectedCuisine,
  selectedFilter,
  setSelectedFilter,
  filterInput,
  setFilterInput,
  livePreviewMeals,
  isLivePreviewLoading,
  showLivePreview,
  onSelectPreviewMeal,
  isSearching,
  searchError,
  searchEmptyMessage,
  recommendedMeal,
  lastSearchQuery,
  currentIngredientOrCategory,
  currentSearchValue,
  currentFeedback,
  savedFeedback,
  isStepOneValid,
  isStepTwoValid,
  onSubmitForm,
  onLike,
  onDislike,
}: RecommendPanelProps) {
  return (
    <>
      <section className="panel" aria-labelledby="form-title">
        <h2 id="form-title">Pick ingredients or category</h2>

        <form onSubmit={onSubmitForm} className="search-form" noValidate>
          {step === 1 ? (
            <CuisineStep
              cuisines={cuisines}
              selectedCuisine={selectedCuisine}
              setSelectedCuisine={setSelectedCuisine}
            />
          ) : (
            <FilterStep
              filterOptions={filterOptions}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
              filterInput={filterInput}
              setFilterInput={setFilterInput}
              livePreviewMeals={livePreviewMeals}
              isLivePreviewLoading={isLivePreviewLoading}
              showLivePreview={showLivePreview}
              onSelectPreviewMeal={onSelectPreviewMeal}
            />
          )}

          <BuilderActions
            step={step}
            setStep={setStep}
            isStepOneValid={isStepOneValid}
            isStepTwoValid={isStepTwoValid}
            isSearching={isSearching}
            hasRecommendedMeal={recommendedMeal !== null}
          />
        </form>

        <div className="result-area" aria-live="polite">
          {searchError && (
            <p className="error" role="alert">
              {searchError}
            </p>
          )}

          {searchEmptyMessage && !isSearching && <p className="status">{searchEmptyMessage}</p>}
        </div>
      </section>

      {recommendedMeal && !isSearching && (
        <div className="result-area recipe-result-area" aria-live="polite">
          <RecipeCard
            meal={recommendedMeal}
            lastSearchQuery={lastSearchQuery}
            selectedCuisine={selectedCuisine}
            ingredientOrCategory={currentIngredientOrCategory}
            currentSearchValue={currentSearchValue}
            currentFeedback={currentFeedback}
            savedFeedback={savedFeedback}
            onLike={onLike}
            onDislike={onDislike}
          />
        </div>
      )}
    </>
  );
}
