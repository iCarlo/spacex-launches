import type { Launch, LaunchStatus } from "@/types/launch";

const API_BASE = "https://api.spacexdata.com/v3/launches";
const API_UPCOMING = "https://api.spacexdata.com/v3/launches/upcoming";
const PAGE_SIZE = 12;

export async function fetchLaunches(
  page: number,
  status: LaunchStatus,
  rocketName: string
): Promise<Launch[]> {
  const offset = page * PAGE_SIZE;
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    offset: String(offset),
  });

  if (status === "success") {
    params.set("launch_success", "true");
  } else if (status === "failed") {
    params.set("launch_success", "false");
  }

  if (rocketName.trim()) {
    params.set("rocket_name", rocketName.trim());
  }

  const base = status === "upcoming" ? API_UPCOMING : API_BASE;
  const response = await fetch(`${base}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch launches: ${response.statusText}`);
  }

  return response.json();
}
