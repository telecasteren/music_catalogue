export const filterByQuery = <T>(
  items: T[],
  query: string,
  fields: (keyof T)[],
): T[] => {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  // any field contains the query
  return items.filter((item) =>
    fields.some((field) => {
      const matchedResults = String(item[field]).trim().toLowerCase();
      if (matchedResults.includes(normalized)) {
        return matchedResults;
      }
    }),
  );
};
