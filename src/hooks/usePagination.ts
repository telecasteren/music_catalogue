import { useState } from "react";

export const usePagination = <T>(items: T[], pageSize = 20) => {
  const [page, setPage] = useState(1);

  return {
    visible: items.slice(0, page * pageSize),
    hasMore: page * pageSize < items.length,
    loadMore: () => setPage((p) => p + 1),
    reset: () => setPage(1),
  };
};
