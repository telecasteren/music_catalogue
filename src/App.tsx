import { useState } from "react";
import { useAuth } from "./hooks/useAuth";
import type { MusicEntry, NewEntry } from "./types";
import { albumsApi } from "./api";
import { byArtist } from "./lib/sort";
import { useResource } from "./hooks/useResource";
import { useSearch } from "./hooks/useSearch";
import { useFlashMessage } from "./hooks/useFlashMessage";
import { Catalogue } from "./components/catalogue/Catalogue";
import { MusicForm } from "./components/catalogue/MusicForm";
import { Wishlist } from "./components/wishlist/Wishlist";
import { PrimaryButton } from "./components/ui/PrimaryButton";
import { SearchBar } from "./components/ui/SearchBar";
import { UserMessage } from "./components/ui/UserMessage";
import { LoginForm } from "./components/auth/LoginForm";
import { Box } from "@mui/material";
import {
  LibraryMusicIcon,
  LibraryAddIcon,
  CakeIcon,
} from "./components/ui/icons";

type View = "catalogue" | "wishlist";

const SEARCH_FIELDS: (keyof MusicEntry)[] = [
  "artist",
  "album",
  "genre",
  "releaseYear",
];

const App = () => {
  const [displayLogin, setDisplayLogin] = useState(false);
  const auth = useAuth();

  const [view, setView] = useState<View>("catalogue");
  const [displayForm, setDisplayForm] = useState(false);
  const albums = useResource(albumsApi, byArtist);
  const search = useSearch(albums.items, SEARCH_FIELDS);
  const { message, showSuccess, showError } = useFlashMessage();

  const handleLogin = async (username: string, password: string) => {
    try {
      await auth.login(username, password);
      setDisplayLogin(false);
      showSuccess("Logged in.");
    } catch (error) {
      showError((error as Error).message);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      showSuccess("Logged out.");
    } catch (error) {
      showError(`Error logging out: ${(error as Error).message}`);
    }
  };

  const showView = (next: View) => {
    setDisplayForm(false);
    setView(next);
    search.setQuery("");
  };

  const handleAddAlbum = async (entry: NewEntry<MusicEntry>) => {
    try {
      await albums.add(entry);
      setDisplayForm(false);
      showSuccess("Album added to collection.");
    } catch (error) {
      showError(`Error adding album: ${(error as Error).message}`);
    }
  };

  return (
    <>
      <h1>GrammoFon</h1>

      <div className="action-options">
        <PrimaryButton
          text="Wishlist"
          icon={<CakeIcon />}
          onClick={() => showView("wishlist")}
        />
        <PrimaryButton
          text="Catalogue"
          icon={<LibraryMusicIcon />}
          onClick={() => showView("catalogue")}
        />
        {view === "catalogue" && (
          <Box className="admin-only">
            <PrimaryButton
              text="New entry"
              icon={<LibraryAddIcon />}
              onClick={() => setDisplayForm(true)}
            />
          </Box>
        )}

        {auth.user ? (
          <PrimaryButton text="Log out" onClick={handleLogout} />
        ) : (
          <PrimaryButton
            text="Log in"
            onClick={() => setDisplayLogin(!displayLogin)}
          />
        )}
      </div>

      {message && <UserMessage {...message} />}
      {displayLogin && <LoginForm onSubmit={handleLogin} />}
      {displayForm && <MusicForm onSubmit={handleAddAlbum} />}

      {view === "catalogue" && (
        <SearchBar
          label="Search catalogue..."
          query={search.query}
          onSearch={search.setQuery}
        />
      )}

      {albums.error && (
        <UserMessage
          text={`Failed to fetch albums. ${albums.error}`}
          isSuccess={false}
        />
      )}

      {!displayForm &&
        view === "catalogue" &&
        (search.query && search.results.length === 0 ? (
          <div>No results found</div>
        ) : (
          <Catalogue
            key={search.query}
            albums={search.results}
            onDelete={albums.remove}
          />
        ))}

      {!displayForm && view === "wishlist" && <Wishlist />}
    </>
  );
};

export default App;
