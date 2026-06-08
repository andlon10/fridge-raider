import type { Rating } from '../types/recipe';

export type FeedbackButtonConfig = {
  rating: Rating;
  label: string;
  isDisabled: boolean;
};

export function getFeedbackButtons(effectiveFeedback: Rating | null): FeedbackButtonConfig[] {
  if (effectiveFeedback === 'like') {
    return [{ rating: 'like', label: 'Already Liked', isDisabled: true }];
  }

  if (effectiveFeedback === 'dislike') {
    return [{ rating: 'dislike', label: 'Already Disliked', isDisabled: true }];
  }

  return [
    { rating: 'like', label: 'Yes', isDisabled: false },
    { rating: 'dislike', label: 'No', isDisabled: false },
  ];
}
