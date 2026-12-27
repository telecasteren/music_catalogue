import { useState } from "react";
import type { NewEntry, WishlistEntry } from "../../types";
import { InputField } from "../ui/InputField";
import { PrimaryButton } from "../ui/PrimaryButton";
import { AddIcon } from "../ui/icons";

interface WishlistFormProps {
  onSubmit: (entry: NewEntry<WishlistEntry>) => Promise<boolean>;
}

export const WishlistForm = ({ onSubmit }: WishlistFormProps) => {
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const entry = { artist: artist.trim(), album: album.trim() };
    if (!entry.artist || !entry.album) return;

    if (await onSubmit(entry)) {
      setArtist("");
      setAlbum("");
    }
  };

  return (
    <form className="wishlist-form" onSubmit={handleSubmit}>
      <div className="wishlist-input-container">
        <InputField
          label="Artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
        />
        <InputField
          label="Album"
          value={album}
          onChange={(e) => setAlbum(e.target.value)}
        />
      </div>
      <PrimaryButton text="Add to wishlist" icon={<AddIcon />} type="submit" />
    </form>
  );
};
