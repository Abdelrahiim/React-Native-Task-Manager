/**
 * Utility functions for task operations
 * Pure functions for task data manipulation
 */

import { AppConfig } from "@/config/app.config";
import { Task } from "@/types/task";

/**
 * Generate a unique ID for a new task
 * Uses timestamp + random string for uniqueness
 */
export function generateTaskId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

/**
 * Validate task description
 * Checks length constraints and trims whitespace
 */
export function validateTaskDescription(description: string): boolean {
  const trimmed = description.trim();
  return (
    trimmed.length >= AppConfig.validation.minTaskLength &&
    trimmed.length <= AppConfig.validation.maxTaskLength
  );
}

/**
 * Sort tasks by creation date (newest first)
 * Returns a new array without mutating the original
 */
export function sortTasksByDate(tasks: Task[]): Task[] {
  return [...tasks].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

/**
 * Filter tasks by completion status
 */
export function filterTasksByStatus(tasks: Task[], completed: boolean): Task[] {
  return tasks.filter((task) => task.completed === completed);
}

/**
 * Get task statistics
 */
export function getTaskStats(tasks: Task[]) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const completionPercentage =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    completed,
    pending,
    completionPercentage,
  };
}
