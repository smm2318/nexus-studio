export type TaskState = "queued" | "running" | "succeeded" | "failed" | "cancelled";
export interface TaskDefinition { id: string; command: string; dependsOn?: string[]; }
export interface TaskSnapshot { id: string; state: TaskState; startedAt?: number; finishedAt?: number; error?: string; }
export function validateTaskGraph(tasks: TaskDefinition[]): void {
  const ids = new Set(tasks.map((task) => task.id));
  if (ids.size !== tasks.length) throw new Error("Task IDs must be unique");
  for (const task of tasks) for (const dependency of task.dependsOn ?? []) {
    if (!ids.has(dependency)) throw new Error(`Unknown dependency: ${dependency}`);
    if (dependency === task.id) throw new Error("A task cannot depend on itself");
  }
}
export function readyTasks(tasks: TaskDefinition[], completed: ReadonlySet<string>): TaskDefinition[] {
  return tasks.filter((task) => !completed.has(task.id) && (task.dependsOn ?? []).every((dependency) => completed.has(dependency)));
}
