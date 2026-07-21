import { TaskCard } from "./TaskCard";
import type { Task } from "../lib/api-client";

/**
 * Renders a list of TaskCard components.
 */
export function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <ul>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </ul>
  );
}
