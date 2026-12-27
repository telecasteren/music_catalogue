import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import { GENRES } from "../../constants/genres";

interface GenreSelectProps {
  value: string;
  onChange: (e: SelectChangeEvent) => void;
}

export const GenreSelect = ({ value, onChange }: GenreSelectProps) => (
  <FormControl fullWidth>
    <InputLabel id="genre-label">Genre</InputLabel>
    <Select
      labelId="genre-label"
      id="genre"
      value={value}
      label="Genre"
      onChange={onChange}
      MenuProps={{ slotProps: { paper: { sx: { maxHeight: 250 } } } }}
    >
      {GENRES.map((genre) => (
        <MenuItem key={genre.value} value={genre.value}>
          {genre.label}
        </MenuItem>
      ))}
    </Select>
  </FormControl>
);
