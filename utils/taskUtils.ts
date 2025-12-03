/**
 * Utility functions for task operations
 */

import { Task } from '@/types/task';

/**
 * Generate a unique ID for a new task
 */
export function generateTaskId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

/**
 * Validate task description
 */
export function validateTaskDescription(description: string): boolean {
  return description.trim().length > 0;
}

/**
 * Sort tasks by creation date (newest first)
 */
export function sortTasksByDate(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

