import { TaskList } from "../components/TaskList";
import { fetchTasks } from "../lib/api-client";

/**
 * Entry point for the demo app. Fetches the task list server-side
 * and renders it inside the TaskList component.
 */
export default async function Page() {
  const tasks = await fetchTasks();
  return (
    <main>
      <h1>Task Board</h1>
      <TaskList tasks={tasks} />
    </main>
  );
}
