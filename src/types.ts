export type MusicEntry = {
  id: number;
  artist: string;
  album: string;
  genre: string;
  releaseYear: number;
};

export type WishlistEntry = {
  id: number;
  artist: string;
  album: string;
};

export type NewEntry<T extends { id: number }> = Omit<T, "id">;
