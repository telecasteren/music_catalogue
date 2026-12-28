import type { AuthUser, MusicEntry, WishlistEntry } from "../types";
import { createResourceApi, request } from "./client";

export const albumsApi = createResourceApi<MusicEntry>("/albums");
export const wishlistApi = createResourceApi<WishlistEntry>("/wishlist");

export const authApi = {
  me: () => request<AuthUser | null>("/auth/me"),
  login: (username: string, password: string) =>
    request<AuthUser>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  logout: () => request<void>("/auth/logout", { method: "POST" }),
};
