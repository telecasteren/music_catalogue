import { useEffect, useState } from "react";
import type { ResourceApi } from "../api/client";
import type { NewEntry } from "../types";

export const useResource = <T extends { id: number }>(
  api: ResourceApi<T>,
  compare?: (a: T, b: T) => number,
) => {
  const [items, setItems] = useState<T[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api
      .list()
      .then((data) => active && setItems(compare ? data.sort(compare) : data))
      .catch((e: Error) => active && setError(e.message));
    return () => {
      active = false;
    };
  }, [api, compare]);

  const add = async (entry: NewEntry<T>) => {
    const created = await api.add(entry);
    setItems((prev) => [created, ...prev]);
    return created;
  };

  const remove = async (id: number) => {
    await api.remove(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return { items, error, add, remove };
};
