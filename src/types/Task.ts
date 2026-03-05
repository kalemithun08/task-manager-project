// Task status types
export type TaskStatus = "todo" | "inProgress" | "completed";

// Task interface defining the structure of a task
export interface Task {
  id: string; // Unique identifier
  title: string; // Task title
  description: string; // Task details
  status: TaskStatus; // Current status of the task
  createdAt: number; // Timestamp when task was created
}
