import IconButton from '@mui/material/IconButton';
import ClearIcon from '@mui/icons-material/Clear';
import ThumbDownAltOutlinedIcon from '@mui/icons-material/ThumbDownAltOutlined';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import { IMAGE_PLACEHOLDER } from '../../../constants/app';
import { readableQuery } from '../../../utils/recipe';
import type { HistoryItem } from '../../../types/recipe';
import type { PaginatedColumn } from '../../../components/PaginatedTable';

export function buildHistoryColumns(
  onRemove: (entryId: string) => void,
): PaginatedColumn<HistoryItem>[] {
  return [
    {
      id: 'preview',
      label: 'Preview',
      minWidth: 110,
      renderCell: (item: HistoryItem) => (
        <img
          className="history-thumb"
          src={item.image || IMAGE_PLACEHOLDER}
          alt={`Preview of ${item.title}`}
          onError={(event) => {
            event.currentTarget.src = IMAGE_PLACEHOLDER;
          }}
        />
      ),
    },
    {
      id: 'title',
      label: 'Recipe',
      minWidth: 200,
      renderCell: (item: HistoryItem) => (
        <div className="history-main-cell">
          <strong>{item.title}</strong>
          <span className="history-subtext">ID: {item.recipeId}</span>
        </div>
      ),
    },
    {
      id: 'query',
      label: 'Search Query',
      minWidth: 220,
      renderCell: (item: HistoryItem) => (
        <span>{`${item.query.cuisine} - ${readableQuery(item.query.mode, item.query.value)}`}</span>
      ),
    },
    {
      id: 'ratedAt',
      label: 'Rated At',
      minWidth: 170,
      renderCell: (item: HistoryItem) => <span>{new Date(item.timestamp).toLocaleString()}</span>,
    },
    {
      id: 'rating',
      label: 'Rating',
      minWidth: 120,
      align: 'right',
      renderCell: (item: HistoryItem) => (
        <span className={`badge ${item.rating}`}>
          {item.rating === 'like' ? (
            <>
              <ThumbUpAltOutlinedIcon className="rating-icon" fontSize="inherit" />
              Liked
            </>
          ) : (
            <>
              <ThumbDownAltOutlinedIcon className="rating-icon" fontSize="inherit" />
              Disliked
            </>
          )}
        </span>
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      renderCell: (item: HistoryItem) => (
        <IconButton
          aria-label={`Remove ${item.title} from history`}
          onClick={() => onRemove(item.id)}
          size="small"
        >
          <ClearIcon fontSize="small" />
        </IconButton>
      ),
    },
  ];
}
