import { Task } from '@/types/task';
import { generateTaskId, validateTaskDescription } from '@/utils/taskUtils';
import React, { createContext, ReactNode, useCallback, useContext, useState } from 'react';

interface TaskContextType {
  tasks: Task[];
  addTask: (description: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskProviderProps {
  children: ReactNode;
}

/**
 * TaskProvider manages all task-related state and operations
 * Uses React Context API for state management (no external dependencies)
 */
export function TaskProvider({ children }: TaskProviderProps) {
  const [tasks, setTasks] = useState<Task[]>([]);

  // useCallback memoizes the function to prevent unnecessary re-renders
  // of components consuming this context. It maintains referential stability
  // across renders, optimizing performance for child components.
  // Note: In React 19 with React Compiler, this might not be needed as
  // the compiler can automatically optimize function references.
  const addTask = useCallback((description: string) => {
    if (!validateTaskDescription(description)) return;

    const newTask: Task = {
      id: generateTaskId(),
      description: description.trim(),
      completed: false,
      createdAt: new Date(),
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }, []);

  const value: TaskContextType = {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

/**
 * Custom hook to access task context
 * Throws an error if used outside of TaskProvider
 */
export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}

