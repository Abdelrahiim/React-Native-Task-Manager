/**
 * Utility functions for task operations
 * Pure functions for task data manipulation
 */

import { AppConfig } from "@/config/app.config";

/**
 * Generate a unique ID for a new task
 * Uses timestamp + random string for uniqueness
 */
export function generateTaskId(): string {
  return Date.now().toString() + Math.random().toString(36).slice(2, 11);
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
