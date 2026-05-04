import { useEffect, useRef, useCallback, useState } from "react";
import { Loader2, Rocket, SearchX } from "lucide-react";
import { LaunchCard } from "@/components/launch-card";
import { LaunchCardSkeleton } from "@/components/launch-card-skeleton";
import { SearchFilter } from "@/components/search-filter";
import { useLaunches } from "@/hooks/use-launches";
import type { LaunchStatus } from "@/types/launch";

export function LaunchList() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<LaunchStatus>("all");

  const {
    launches,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useLaunches(search, status);

  const observerRef = useRef<IntersectionObserver | null>(null);

  const lastElementRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isFetchingNextPage) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage();
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [isFetchingNextPage, hasNextPage, fetchNextPage],
  );

  useEffect(() => {
    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  // Initial loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <SearchFilter
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <LaunchCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <div className="rounded-full bg-destructive/10 p-4">
          <Rocket className="h-8 w-8 text-destructive" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold">Failed to load launches</h3>
          <p className="text-sm text-muted-foreground">
            {error?.message ?? "Something went wrong"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />

      {launches.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <div className="rounded-full bg-muted p-4">
            <SearchX className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="text-center">
            <h3 className="text-lg font-semibold">No launches found</h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {launches.map((launch, index) => (
              <div
                key={launch.flight_number}
                ref={index === launches.length - 1 ? lastElementRef : undefined}
              >
                <LaunchCard launch={launch} />
              </div>
            ))}
          </div>

          {/* Loading indicator at bottom */}
          {isFetchingNextPage && (
            <div className="flex justify-center py-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="text-sm">Loading more launches...</span>
              </div>
            </div>
          )}

          {/* End of list message */}
          {!hasNextPage && launches.length > 0 && (
            <div className="flex justify-center py-6">
              <p className="text-sm text-muted-foreground">
                All {launches.length} launches loaded
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
