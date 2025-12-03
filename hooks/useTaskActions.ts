
import { useTasks } from '@/context/TaskContext';
import { useHaptics } from './useHaptics';

export function useTaskActions() {
  const { addTask, toggleTask, deleteTask } = useTasks();
  const haptics = useHaptics();

  const handleAddTask = (description: string) => {
    const trimmed = description.trim();
    if (trimmed.length === 0) {
      haptics.error();
      return false;
    }
    addTask(trimmed);
    haptics.success();
    return true;
  };

  const handleToggleTask = (id: string) => {
    haptics.light();
    toggleTask(id);
  };

  const handleDeleteTask = (id: string, onConfirm?: () => void) => {
    haptics.medium();
    if (onConfirm) {
      onConfirm();
    }
    deleteTask(id);
  };

  return {
    addTask: handleAddTask,
    toggleTask: handleToggleTask,
    deleteTask: handleDeleteTask,
  };
}

