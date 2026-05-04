import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { LaunchStatus } from "@/types/launch";

interface SearchFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: LaunchStatus;
  onStatusChange: (status: LaunchStatus) => void;
}

const statuses: { label: string; value: LaunchStatus }[] = [
  { label: "All", value: "all" },
  { label: "Success", value: "success" },
  { label: "Failed", value: "failed" },
  { label: "Upcoming", value: "upcoming" },
];

export function SearchFilter({
  search,
  onSearchChange,
  status,
  onStatusChange,
}: SearchFilterProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by rocket name..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
      <div className="flex gap-2">
        {statuses.map((s) => (
          <Button
            key={s.value}
            variant={status === s.value ? "default" : "outline"}
            size="sm"
            onClick={() => onStatusChange(s.value)}
            className="text-xs sm:text-sm"
          >
            {s.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
