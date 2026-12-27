export type SortDirection = "asc" | "desc";

export const byArtist = (a: { artist: string }, b: { artist: string }) =>
  a.artist.localeCompare(b.artist);

export const sortBy = <T>(
  items: T[],
  key: keyof T,
  direction: SortDirection = "asc",
): T[] =>
  [...items].sort((a, b) => {
    const x = a[key];
    const y = b[key];

    const result =
      typeof x === "string"
        ? x.localeCompare(String(y))
        : Number(x) - Number(y);
    const flipped = result * -1;

    return direction === "asc" ? result : flipped;
  });
