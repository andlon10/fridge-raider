import { useMemo } from 'react';
import ThumbDownAltOutlinedIcon from '@mui/icons-material/ThumbDownAltOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import type { HistoryItem, RatingStats } from '../../../types/recipe';
import { PaginatedTable } from '../../../components/PaginatedTable';
import { buildHistoryColumns } from './historyColumns';

type HistoryPanelProps = {
  history: HistoryItem[];
  ratingStats: RatingStats;
  onRemove: (entryId: string) => void;
};

export function HistoryPanel({ history, ratingStats, onRemove }: HistoryPanelProps) {
  const columns = useMemo(() => buildHistoryColumns(onRemove), [onRemove]);

  return (
    <section className="panel" aria-labelledby="history-title">
      <h2 id="history-title">Rated recommendations history</h2>
      <div className="stats history-stats" aria-label="Saved feedback totals">
        <span className="pill like">
          <ThumbUpAltOutlinedIcon className="rating-icon" fontSize="inherit" />
          Liked: {ratingStats.likes}
        </span>
        <span className="pill dislike">
          <ThumbDownAltOutlinedIcon className="rating-icon" fontSize="inherit" />
          Disliked: {ratingStats.dislikes}
        </span>
      </div>
      <PaginatedTable
        rows={history}
        columns={columns}
        getRowId={(item) => item.id}
        emptyMessage="No rated recipes yet. Go to Recommend and rate one."
        ariaLabel="Rated recipe history table"
        rowsPerPageOptions={[5, 10, 20]}
        initialRowsPerPage={5}
      />
    </section>
  );
}
