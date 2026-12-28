import { useState } from "react";
import type { NewEntry, WishlistEntry } from "../../types";
import { wishlistApi } from "../../api";
import { byArtist } from "../../lib/sort";
import { useResource } from "../../hooks/useResource";
import { useSearch } from "../../hooks/useSearch";
import { usePagination } from "../../hooks/usePagination";
import { useFlashMessage } from "../../hooks/useFlashMessage";
import { PrimaryButton } from "../ui/PrimaryButton";
import { SearchBar } from "../ui/SearchBar";
import { UserMessage } from "../ui/UserMessage";
import { DeleteButton } from "../ui/DeleteButton";
import { SeeMoreButton } from "../ui/SeeMoreButton";
import { AddIcon } from "../ui/icons";
import { WishlistForm } from "./WishlistForm";

const SEARCH_FIELDS: (keyof WishlistEntry)[] = ["artist", "album"];

interface WishlistProps {
  isAdmin: boolean;
}

export const Wishlist = ({ isAdmin }: WishlistProps) => {
  const [displayForm, setDisplayForm] = useState(false);
  const wishlist = useResource(wishlistApi, byArtist);
  const search = useSearch(wishlist.items, SEARCH_FIELDS);
  const pagination = usePagination(search.results);
  const { message, showSuccess, showError } = useFlashMessage();

  const handleSearch = (query: string) => {
    search.setQuery(query);
    pagination.reset();
  };

  const handleAdd = async (entry: NewEntry<WishlistEntry>) => {
    try {
      await wishlist.add(entry);
      showSuccess(`Album ${entry.artist} - ${entry.album} added to wishlist.`);
      return true;
    } catch (error) {
      showError(`Error adding album: ${(error as Error).message}`);
      return false;
    }
  };

  const handleDelete = async (entry: WishlistEntry) => {
    const name = `${entry.artist} - ${entry.album}`;
    const confirmed = window.confirm(
      `Are you sure you want to delete ${name} from your wishlist?`,
    );
    if (!confirmed) return;

    try {
      await wishlist.remove(entry.id);
      showSuccess(`Album ${name} deleted from wishlist.`);
    } catch (error) {
      showError(`Error deleting album ${name}: ${(error as Error).message}`);
    }
  };

  return (
    <div className="wishlist-container">
      <h1>Wishlist</h1>
      <p>A list of records I want to acquire.</p>

      {isAdmin && (
        <>
          <PrimaryButton
            text="Add new entry"
            icon={<AddIcon />}
            onClick={() => setDisplayForm(true)}
          />
          {displayForm && <WishlistForm onSubmit={handleAdd} />}
        </>
      )}

      <SearchBar
        label="Search wishlist..."
        query={search.query}
        onSearch={handleSearch}
      />

      {wishlist.error && (
        <UserMessage
          text={`Failed to fetch wishlist. ${wishlist.error}`}
          isSuccess={false}
        />
      )}
      {message && <UserMessage {...message} />}
      {search.query && search.results.length === 0 && (
        <UserMessage text="No results found." isSuccess={false} />
      )}

      <h2>Artist | Album</h2>
      <ul className="wishlist-ul">
        {pagination.visible.map((entry) => (
          <li key={entry.id}>
            {entry.artist} - {entry.album}
            {isAdmin && (
              <DeleteButton
                label={`Delete ${entry.artist} - ${entry.album}`}
                onClick={() => handleDelete(entry)}
              />
            )}
          </li>
        ))}
      </ul>

      {pagination.hasMore && <SeeMoreButton onClick={pagination.loadMore} />}
    </div>
  );
};
