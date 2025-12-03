export const Messages = {
  // Task actions
  addTask: 'Add',
  addTaskPlaceholder: 'Add a new task...',
  deleteTask: 'Delete Task',
  deleteTaskConfirm: (description: string) => `Delete "${description}"?`,
  deleteButton: 'Delete',
  cancelButton: 'Cancel',
  
  // Empty states
  emptyTitle: 'No tasks yet',
  emptyDescription: 'Add a task above to get started',
  
  // Screen titles
  appTitle: 'Tasks',
  
  // Accessibility
  accessibility: {
    taskInput: 'Task description input',
    addTaskButton: 'Add task',
    taskCheckbox: (completed: boolean) => 
      completed ? 'Mark task as incomplete' : 'Mark task as complete',
    taskDescription: (description: string) => `Task: ${description}`,
    deleteTaskButton: 'Delete task',
  },
} as const;

