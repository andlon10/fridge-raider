import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

type CuisineStepProps = {
  cuisines: string[];
  selectedCuisine: string;
  setSelectedCuisine: (value: string) => void;
};

export function CuisineStep({ cuisines, selectedCuisine, setSelectedCuisine }: CuisineStepProps) {
  return (
    <div className="field-group">
      <TextField
        id="cuisine-select"
        label="Choose cuisine"
        select
        size="small"
        fullWidth
        value={selectedCuisine}
        onChange={(event) => setSelectedCuisine(event.target.value)}
        required
      >
        <MenuItem value="">Choose a cuisine</MenuItem>
        {cuisines.map((cuisine) => (
          <MenuItem key={cuisine} value={cuisine}>
            {cuisine}
          </MenuItem>
        ))}
      </TextField>
    </div>
  );
}
