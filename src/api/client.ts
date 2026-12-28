import type { NewEntry } from "../types";

export const request = async <T>(
  path: string,
  init?: RequestInit,
): Promise<T> => {
  const response = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const body = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(body?.error || response.statusText || "Request failed");
  }
  return body as T;
};

export type ResourceApi<T extends { id: number }> = {
  list: () => Promise<T[]>;
  add: (entry: NewEntry<T>) => Promise<T>;
  remove: (id: number) => Promise<void>;
};

export const createResourceApi = <T extends { id: number }>(
  path: string,
): ResourceApi<T> => ({
  list: () => request<T[]>(path),
  add: (entry) =>
    request<T>(path, { method: "POST", body: JSON.stringify(entry) }),
  remove: (id) => request<void>(`${path}/${id}`, { method: "DELETE" }),
});
