/**
 * Formats an ISO date string as a short human-readable due date.
 */
export function formatDueDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
