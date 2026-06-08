import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

import type { MealSummary, SearchFilterOption } from '../../../types/recipe';
import { LiveRecipePreview } from './LiveRecipePreview';

type FilterStepProps = {
  filterOptions: SearchFilterOption[];
  selectedFilter: SearchFilterOption | null;
  setSelectedFilter: (value: SearchFilterOption | null) => void;
  filterInput: string;
  setFilterInput: (value: string) => void;
  livePreviewMeals: MealSummary[];
  isLivePreviewLoading: boolean;
  showLivePreview: boolean;
  onSelectPreviewMeal: (mealId: string) => void;
};

export function FilterStep({
  filterOptions,
  selectedFilter,
  setSelectedFilter,
  filterInput,
  setFilterInput,
  livePreviewMeals,
  isLivePreviewLoading,
  showLivePreview,
  onSelectPreviewMeal,
}: FilterStepProps) {
  return (
    <div className="field-group">
      {showLivePreview && (
        <LiveRecipePreview
          meals={livePreviewMeals}
          isLoading={isLivePreviewLoading}
          onSelectMeal={onSelectPreviewMeal}
        />
      )}
      <Autocomplete
        disablePortal
        options={filterOptions}
        value={selectedFilter}
        inputValue={filterInput}
        onInputChange={(_event, newInputValue) => setFilterInput(newInputValue)}
        onChange={(_event, value) => setSelectedFilter(value)}
        slotProps={{
          popper: {
            placement: 'bottom-start',
            sx: {
              zIndex: 1,
            },
            modifiers: [
              {
                name: 'flip',
                enabled: false,
              },
            ],
          },
          listbox: {
            sx: {
              maxHeight: 220,
            },
          },
        }}
        groupBy={(option) => (option.mode === 'ingredient' ? 'Ingredients' : 'Categories')}
        getOptionLabel={(option) => option.label}
        isOptionEqualToValue={(option, value) => {
          return option.mode === value.mode && option.value === value.value;
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            id="filter-input"
            label="Ingredient or category"
            placeholder="Search and choose a filter"
            required
            size="small"
            fullWidth
          />
        )}
      />
      <p className="help" aria-live="polite">
        Choose an ingredient or category to build a recipe around.
      </p>
    </div>
  );
}
