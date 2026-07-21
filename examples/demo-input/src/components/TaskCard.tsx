import { formatDueDate } from "../lib/format";
import type { Task } from "../lib/api-client";

/**
 * Displays a single task with its title and formatted due date.
 */
export function TaskCard({ task }: { task: Task }) {
  return (
    <li>
      <strong>{task.title}</strong>
      <span>{formatDueDate(task.dueDate)}</span>
    </li>
  );
}
