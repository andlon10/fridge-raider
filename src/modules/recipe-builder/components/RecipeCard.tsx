import Button from '@mui/material/Button';
import ThumbDownAltOutlinedIcon from '@mui/icons-material/ThumbDownAltOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';

import { IMAGE_PLACEHOLDER } from '../../../constants/app';
import type {
  IngredientOrCategory,
  MealDetails,
  QuerySnapshot,
  Rating,
} from '../../../types/recipe';
import { readableQuery } from '../../../utils/recipe';
import { getFeedbackButtons } from '../../../utils/recipeCard';

type RecipeCardProps = {
  meal: MealDetails;
  lastSearchQuery: QuerySnapshot | null;
  selectedCuisine: string;
  ingredientOrCategory: IngredientOrCategory;
  currentSearchValue: string;
  currentFeedback: Rating | null;
  savedFeedback: Rating | null;
  onLike: () => void;
  onDislike: () => void;
};

export function RecipeCard({
  meal,
  lastSearchQuery,
  selectedCuisine,
  ingredientOrCategory,
  currentSearchValue,
  currentFeedback,
  savedFeedback,
  onLike,
  onDislike,
}: RecipeCardProps) {
  const { title, image, area, category, instructions, recipeUrl } = meal;
  const effectiveFeedback = savedFeedback ?? currentFeedback;
  const feedbackButtons = getFeedbackButtons(effectiveFeedback);

  return (
    <article className="recipe-card" aria-label="Recommended recipe">
      <img
        src={image || IMAGE_PLACEHOLDER}
        alt={`Photo of ${title}`}
        onError={(event) => {
          event.currentTarget.src = IMAGE_PLACEHOLDER;
        }}
      />

      <div className="card-body">
        <h3>{title}</h3>
        <p className="meta">
          <span>
            {area} ({category})
          </span>
        </p>
        <p className="query-text">
          Searched for:{' '}
          {lastSearchQuery
            ? `${lastSearchQuery.cuisine}, ${lastSearchQuery.value}`
            : `${selectedCuisine} - ${readableQuery(ingredientOrCategory, currentSearchValue)}`}
        </p>
        <p className="instructions">{instructions.slice(0, 260)}...</p>
        {recipeUrl && (
          <p className="recipe-link-row">
            <a href={recipeUrl} target="_blank" rel="noreferrer" className="recipe-link">
              Open full recipe
            </a>
          </p>
        )}

        <p className="feedback-prompt">Did this recipe match your preferences?</p>
        <div className="card-actions">
          {feedbackButtons.map((button) => {
            const isLike = button.rating === 'like';

            return (
              <Button
                key={button.rating}
                type="button"
                variant="contained"
                className={isLike ? 'like-btn' : 'dislike-btn'}
                disabled={button.isDisabled}
                onClick={button.isDisabled ? undefined : isLike ? onLike : onDislike}
                endIcon={
                  isLike ? (
                    <ThumbUpAltOutlinedIcon fontSize="small" />
                  ) : (
                    <ThumbDownAltOutlinedIcon fontSize="small" />
                  )
                }
              >
                {button.label}
              </Button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
