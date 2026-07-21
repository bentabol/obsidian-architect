export type Task = {
  id: string;
  title: string;
  dueDate: string;
};

/**
 * Fetches the demo task list. In this synthetic example it just
 * returns a static array — a real project would call an API.
 */
export async function fetchTasks(): Promise<Task[]> {
  return [
    { id: "1", title: "Write architecture note", dueDate: "2026-08-01" },
    { id: "2", title: "Review Mermaid diagram", dueDate: "2026-08-02" },
  ];
}
