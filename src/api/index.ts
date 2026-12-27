import type { MusicEntry, WishlistEntry } from "../types";
import { createResourceApi } from "./client";

export const albumsApi = createResourceApi<MusicEntry>("/albums");
export const wishlistApi = createResourceApi<WishlistEntry>("/wishlist");
