import { HistoryPanel } from './components/HistoryPanel';
import { useRecipeHistory } from '../../hooks/useRecipeHistory';
import { HistoryHeader } from './components/HistoryHeader';

export function HistoryPage() {
  const { history, ratingStats, removeHistoryEntry } = useRecipeHistory();

  return (
    <>
      <HistoryHeader />
      <HistoryPanel
        history={history}
        ratingStats={ratingStats}
        onRemove={(entryId) => removeHistoryEntry(entryId)}
      />
    </>
  );
}
