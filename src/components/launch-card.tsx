import { useState } from "react";
import {
  ExternalLink,
  PlayCircle,
  Rocket,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Launch } from "@/types/launch";
import { formatTimeAgo } from "@/lib/format-time-ago";

interface LaunchCardProps {
  launch: Launch;
}

function getStatus(launch: Launch) {
  if (launch.upcoming) {
    return { label: "Upcoming", variant: "warning" as const };
  }
  if (launch.launch_success) {
    return { label: "Success", variant: "success" as const };
  }
  return { label: "Failed", variant: "destructive" as const };
}

export function LaunchCard({ launch }: LaunchCardProps) {
  const [expanded, setExpanded] = useState(false);
  const status = getStatus(launch);
  const image = launch.links.mission_patch_small ?? launch.links.mission_patch;

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-0">
        {/* Always visible: Mission Name + Status + Toggle */}
        <div className="flex items-center justify-between gap-2 p-4">
          <div className="flex items-center gap-2 min-w-0">
            <h3 className="truncate text-base font-semibold leading-tight sm:text-lg">
              {launch.mission_name}
            </h3>
            <Badge variant={status.variant} className="shrink-0">
              {status.label}
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="shrink-0 text-xs"
          >
            {expanded ? (
              <>
                Hide <ChevronUp className="ml-1 h-3 w-3" />
              </>
            ) : (
              <>
                View <ChevronDown className="ml-1 h-3 w-3" />
              </>
            )}
          </Button>
        </div>

        {/* Expandable details */}
        {expanded && (
          <div className="border-t px-4 pb-4 pt-3">
            <div className="flex gap-4">
              {/* Mission Patch */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-muted/50 sm:h-24 sm:w-24">
                {image ? (
                  <img
                    src={image}
                    alt={`${launch.mission_name} mission patch`}
                    className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                    loading="lazy"
                  />
                ) : (
                  <Rocket className="h-8 w-8 text-muted-foreground" />
                )}
              </div>

              {/* Details */}
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <h4 className="text-sm font-semibold sm:text-base">
                  {launch.mission_name}
                </h4>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  Flight #{launch.flight_number} &middot;{" "}
                  {launch.rocket.rocket_name}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="text-xs text-muted-foreground">
                    {formatTimeAgo(launch.launch_date_local)}
                  </span>

                  <div className="flex gap-2">
                    {launch.links.article_link && (
                      <a
                        href={launch.links.article_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Article
                      </a>
                    )}
                    {launch.links.video_link && (
                      <a
                        href={launch.links.video_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                      >
                        <PlayCircle className="h-3 w-3" />
                        Video
                      </a>
                    )}
                  </div>
                </div>

                {launch.details && (
                  <p className="mt-2 text-xs text-muted-foreground">
                    {launch.details}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
