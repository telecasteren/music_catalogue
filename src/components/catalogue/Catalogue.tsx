import { useMemo, useState } from "react";
import type { MusicEntry } from "../../types";
import { sortBy, type SortDirection } from "../../lib/sort";
import { useFlashMessage } from "../../hooks/useFlashMessage";
import { usePagination } from "../../hooks/usePagination";
import { UserMessage } from "../ui/UserMessage";
import { SeeMoreButton } from "../ui/SeeMoreButton";
import { CatalogueTable, type SortKey } from "./CatalogueTable";

interface CatalogueProps {
  albums: MusicEntry[];
  isAdmin: boolean;
  onDelete: (id: number) => Promise<void>;
}

export const Catalogue = ({ albums, isAdmin, onDelete }: CatalogueProps) => {
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const { message, showSuccess, showError } = useFlashMessage();

  const sortedAlbums = useMemo(
    () => (sortKey ? sortBy(albums, sortKey, sortDirection) : albums),
    [albums, sortKey, sortDirection],
  );
  const pagination = usePagination(sortedAlbums);

  const handleSort = (key: SortKey) => {
    const sameColumn = sortKey === key;
    setSortDirection(sameColumn && sortDirection === "asc" ? "desc" : "asc");
    setSortKey(key);
    pagination.reset();
  };

  const handleDelete = async (album: MusicEntry) => {
    const name = `${album.artist} - ${album.album}`;
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return;

    try {
      await onDelete(album.id);
      showSuccess(`Album ${name} deleted.`);
    } catch (error) {
      showError(`Error deleting album ${name}: ${(error as Error).message}`);
    }
  };

  return (
    <div>
      <h1>Collection ({sortedAlbums.length})</h1>
      <p>
        Updated list of albums per artist in my collection. The list is sorted
        by release year and alphabetically by artist name.
      </p>
      {message && <UserMessage {...message} />}

      <CatalogueTable
        isAdmin={isAdmin}
        albums={pagination.visible}
        onSort={handleSort}
        onDelete={handleDelete}
      />
      {pagination.hasMore && <SeeMoreButton onClick={pagination.loadMore} />}
    </div>
  );
};
