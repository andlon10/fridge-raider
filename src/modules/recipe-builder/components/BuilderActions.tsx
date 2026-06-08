import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import type { Step } from '../../../types/recipe';

type BuilderActionsProps = {
  step: Step;
  setStep: (step: Step) => void;
  isStepOneValid: boolean;
  isStepTwoValid: boolean;
  isSearching: boolean;
  hasRecommendedMeal: boolean;
};

export function BuilderActions({
  step,
  setStep,
  isStepOneValid,
  isStepTwoValid,
  isSearching,
  hasRecommendedMeal,
}: BuilderActionsProps) {
  return (
    <div className="actions-row">
      {step === 2 && (
        <Button type="button" variant="contained" className="ghost" onClick={() => setStep(1)}>
          Back
        </Button>
      )}

      <Button
        type="submit"
        variant="contained"
        className="primary"
        disabled={(step === 1 && !isStepOneValid) || (step === 2 && !isStepTwoValid) || isSearching}
      >
        {step === 1 ? 'Next' : hasRecommendedMeal ? 'Find another recipe' : 'Find a recipe'}
        {isSearching && <CircularProgress size={16} color="inherit" sx={{ ml: 1 }} />}
      </Button>
    </div>
  );
}
