import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchLaunches } from "@/api/launches";
import type { LaunchStatus } from "@/types/launch";
import { useMemo } from "react";

export function useLaunches(search: string, status: LaunchStatus) {
  const query = useInfiniteQuery({
    queryKey: ["launches", status, search],
    queryFn: ({ pageParam }) => fetchLaunches(pageParam, status, search),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _allPages, lastPageParam) => {
      if (lastPage.length === 0) return undefined;
      return lastPageParam + 1;
    },
  });

  const launches = useMemo(
    () => query.data?.pages.flat() ?? [],
    [query.data]
  );

  return {
    launches,
    totalLoaded: launches.length,
    fetchNextPage: query.fetchNextPage,
    hasNextPage: query.hasNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}
