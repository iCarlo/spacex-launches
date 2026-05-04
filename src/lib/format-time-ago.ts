function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 0) {
    // Future date
    const absSeconds = Math.abs(seconds);
    if (absSeconds < 60) return `in ${absSeconds} seconds`;
    const minutes = Math.floor(absSeconds / 60);
    if (minutes < 60) return `in ${minutes} minute${minutes !== 1 ? "s" : ""}`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `in ${hours} hour${hours !== 1 ? "s" : ""}`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `in ${days} day${days !== 1 ? "s" : ""}`;
    const months = Math.floor(days / 30);
    if (months < 12) return `in ${months} month${months !== 1 ? "s" : ""}`;
    const years = Math.floor(days / 365);
    return `in ${years} year${years !== 1 ? "s" : ""}`;
  }

  if (seconds < 60) return `${seconds} seconds ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes !== 1 ? "s" : ""} ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours !== 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days !== 1 ? "s" : ""} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months !== 1 ? "s" : ""} ago`;
  const years = Math.floor(days / 365);
  return `${years} year${years !== 1 ? "s" : ""} ago`;
}

export { formatTimeAgo };
