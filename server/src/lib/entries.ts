import { HttpError } from "./errors.js";

type Entry = { artist: string; album: string };

export const parseEntry = (body: unknown): Entry => {
  const { artist, album } = (body ?? {}) as Record<string, unknown>;

  if (typeof artist !== "string" || typeof album !== "string")
    throw new HttpError(
      400,
      "Invalid input. 'artist' and 'album' must be of type string.",
    );

  if (artist.trim() === "" || album.trim() === "")
    throw new HttpError(
      400,
      "Invalid input. 'artist' and 'album' are required.",
    );

  return { artist: artist.trim(), album: album.trim() };
};

export const parseId = (value: string) => {
  const id = Number(value);
  if (!Number.isInteger(id)) throw new HttpError(400, "Invalid id");
  return id;
};

export const sameEntry = ({ artist, album }: Entry) => ({
  artist: { equals: artist, mode: "insensitive" as const },
  album: { equals: album, mode: "insensitive" as const },
});
