import type { Task } from '../types/Task';

// In-memory data store - all tasks managed here
export let tasks: Task[] = [];

// Get all tasks
export const getTasks = (): Task[] => tasks;

// Add new task
export const addTask = (task: Task): void => {
  tasks = [...tasks, task];
};

// Update existing task
export const updateTask = (id: string, updatedTask: Partial<Task>): void => {
  tasks = tasks.map(t => t.id === id ? { ...t, ...updatedTask } : t);
};

// Delete task
export const deleteTask = (id: string): void => {
  tasks = tasks.filter(t => t.id !== id);
};

// Update task status
export const updateTaskStatus = (id: string, status: Task['status']): void => {
  tasks = tasks.map(t => t.id === id ? { ...t, status } : t);
};
