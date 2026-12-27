import { GENRES } from "../constants/genres";

export const formatGenre = (genre: string) =>
  GENRES.find((g) => g.value === genre)?.label ?? genre;
