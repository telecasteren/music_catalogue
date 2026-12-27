import { useMemo, useState } from "react";
import { filterByQuery } from "../lib/search";

export const useSearch = <T>(items: T[], fields: (keyof T)[]) => {
  const [query, setQuery] = useState("");
  const results = useMemo(
    () => filterByQuery(items, query, fields),
    [items, query, fields],
  );

  return { query, setQuery, results };
};
