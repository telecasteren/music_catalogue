import type { MusicEntry } from "../../types";
import { formatGenre } from "../../lib/format";
import { DeleteButton } from "../ui/DeleteButton";
import { SortButton } from "../ui/SortButton";

export type SortKey = "artist" | "album" | "genre" | "releaseYear";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "artist", label: "Artist" },
  { key: "album", label: "Album" },
  { key: "genre", label: "Genre" },
  { key: "releaseYear", label: "Release Year" },
];

interface CatalogueTableProps {
  albums: MusicEntry[];
  onSort: (key: SortKey) => void;
  onDelete: (album: MusicEntry) => void;
  isAdmin: boolean;
}

export const CatalogueTable = ({
  albums,
  onSort,
  onDelete,
  isAdmin,
}: CatalogueTableProps) => (
  <div className="table-container">
    <table>
      <thead>
        <tr>
          {COLUMNS.map(({ key, label }) => (
            <th key={key}>
              <div className="th-content">
                <span>{label}</span>
                <SortButton
                  label={`Sort by ${label}`}
                  onClick={() => onSort(key)}
                />
              </div>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {albums.map((album) => (
          <tr key={album.id}>
            <td>{album.artist}</td>
            <td>{album.album}</td>
            <td>{formatGenre(album.genre)}</td>
            <td>
              <div className="last-col-wrapper">
                {album.releaseYear}
                {isAdmin && (
                  <DeleteButton
                    label={`Delete ${album.artist} - ${album.album}`}
                    onClick={() => onDelete(album)}
                  />
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
