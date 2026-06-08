import CircularProgress from '@mui/material/CircularProgress';

import { IMAGE_PLACEHOLDER } from '../../../constants/app';
import type { MealSummary } from '../../../types/recipe';

type LiveRecipePreviewProps = {
  meals: MealSummary[];
  isLoading: boolean;
  onSelectMeal: (mealId: string) => void;
};

export function LiveRecipePreview({ meals, isLoading, onSelectMeal }: LiveRecipePreviewProps) {
  return (
    <div className="live-preview" aria-live="polite">
      <div className="live-preview-header">
        {isLoading && <CircularProgress size={16} color="inherit" />}
      </div>

      {/* I opted to remove this text as it may clutter the UI, but it may be worth reconsidering */}
      {/* {!isLoading && !meals.length && (
        <p className="status">No recipe previews found for this search.</p>
      )} */}

      {!!meals.length && (
        <ul className="live-preview-list">
          {meals.map((meal) => (
            <li key={meal.idMeal} className="live-preview-item">
              <button
                type="button"
                className="live-preview-button"
                onMouseDown={(event) => {
                  event.preventDefault();
                  void onSelectMeal(meal.idMeal);
                }}
              >
                <img
                  src={meal.strMealThumb || IMAGE_PLACEHOLDER}
                  alt={`Preview of ${meal.strMeal}`}
                  onError={(event) => {
                    event.currentTarget.src = IMAGE_PLACEHOLDER;
                  }}
                />
                <span>{meal.strMeal}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
