/**
 * Task type definition
 * Represents a single task in the task manager
 */
export interface Task {
  id: string;
  description: string;
  completed: boolean;
  createdAt: Date;
}

