import { useState } from "react";
import type { SelectChangeEvent } from "@mui/material";
import dayjs from "dayjs";
import type { MusicEntry, NewEntry } from "../../types";
import { InputField } from "../ui/InputField";
import { PrimaryButton } from "../ui/PrimaryButton";
import { GenreSelect } from "../ui/GenreSelect";
import { YearPicker } from "../ui/YearPicker";
import { AlbumIcon } from "../ui/icons";

interface MusicFormProps {
  onSubmit: (album: NewEntry<MusicEntry>) => void;
}

export const MusicForm = ({ onSubmit }: MusicFormProps) => {
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<NewEntry<MusicEntry>>({
    artist: "",
    album: "",
    genre: "",
    releaseYear: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    setForm({ ...form, genre: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const missingFields = [];
    if (!form.artist) missingFields.push("Artist");
    if (!form.album) missingFields.push("Album");
    if (!form.genre) missingFields.push("Genre");
    if (!form.releaseYear) missingFields.push("Release Year");

    if (missingFields.length > 0) {
      setError(`Required fields left: ${missingFields.join(", ")}`);
      return;
    }

    setError(null);
    onSubmit(form);
  };

  return (
    <div className="music-form-container">
      {error && <div className="form-error">{error}</div>}
      <form className="music-form" onSubmit={handleSubmit}>
        <InputField
          label="Artist"
          id="artist"
          value={form.artist}
          onChange={handleChange}
        />
        <InputField
          label="Album"
          id="album"
          value={form.album}
          onChange={handleChange}
        />
        <GenreSelect value={form.genre} onChange={handleSelectChange} />
        <YearPicker
          value={form.releaseYear ? dayjs(`${form.releaseYear}`) : null}
          onChange={(date) =>
            setForm({ ...form, releaseYear: date ? date.year() : 0 })
          }
        />
        <PrimaryButton
          text="Add to catalogue"
          type="submit"
          icon={<AlbumIcon />}
        />
      </form>
    </div>
  );
};
