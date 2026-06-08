import { useEffect, useState } from 'react';

import { HISTORY_STORAGE_KEY, RATING_STATS_STORAGE_KEY } from '../constants/app';
import type { HistoryItem, RatingStats } from '../types/recipe';
import { safeParse } from '../utils/storage';
import type { AddHistoryEntryInput } from './types';

function buildRatingStats(items: HistoryItem[]): RatingStats {
  return items.reduce<RatingStats>(
    (acc, item) => {
      if (item.rating === 'like') {
        acc.likes += 1;
      } else {
        acc.dislikes += 1;
      }

      return acc;
    },
    { likes: 0, dislikes: 0 },
  );
}

export function useRecipeHistory() {
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    return safeParse<HistoryItem[]>(localStorage.getItem(HISTORY_STORAGE_KEY), []);
  });
  const [ratingStats, setRatingStats] = useState<RatingStats>(() => {
    return safeParse<RatingStats>(localStorage.getItem(RATING_STATS_STORAGE_KEY), {
      likes: 0,
      dislikes: 0,
    });
  });

  useEffect(() => {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(RATING_STATS_STORAGE_KEY, JSON.stringify(ratingStats));
  }, [ratingStats]);

  function addHistoryEntry(input: AddHistoryEntryInput) {
    const entry: HistoryItem = {
      id: crypto.randomUUID(),
      recipeId: input.recipeId,
      title: input.title,
      image: input.image,
      timestamp: new Date().toISOString(),
      query: input.query,
      rating: input.rating,
    };

    setHistory((prev) => [entry, ...prev]);
    setRatingStats((prev) => ({
      likes: prev.likes + (input.rating === 'like' ? 1 : 0),
      dislikes: prev.dislikes + (input.rating === 'dislike' ? 1 : 0),
    }));
  }

  function removeHistoryEntry(entryId: string) {
    setHistory((prev) => {
      const next = prev.filter((entry) => entry.id !== entryId);
      setRatingStats(buildRatingStats(next));
      return next;
    });
  }

  return {
    history,
    ratingStats,
    addHistoryEntry,
    removeHistoryEntry,
  };
}
