import { Messages, UI } from '@/constants';
import { useTaskActions } from '@/hooks';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Task } from '@/types/task';
import React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';

interface TaskItemProps {
  task: Task;
}

/**
 * Clean, minimal task item component
 * Uses custom hooks and constants for better maintainability
 */
export function TaskItem({ task }: TaskItemProps) {
  const { toggleTask, deleteTask } = useTaskActions();
  const iconColor = useThemeColor({}, 'icon');
  const tintColor = useThemeColor({}, 'tint');

  const handleToggle = () => {
    toggleTask(task.id);
  };

  const handleDelete = () => {
    Alert.alert(
      Messages.deleteTask,
      Messages.deleteTaskConfirm(task.description),
      [
        {
          text: Messages.cancelButton,
          style: 'cancel',
        },
        {
          text: Messages.deleteButton,
          style: 'destructive',
          onPress: () => deleteTask(task.id),
        },
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={handleToggle}
        activeOpacity={UI.opacity.pressed}
        accessibilityLabel={Messages.accessibility.taskCheckbox(task.completed)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
      >
        <View
          style={[
            styles.checkbox,
            task.completed && { backgroundColor: tintColor, borderColor: tintColor },
            !task.completed && { borderColor: iconColor },
          ]}
        >
          {task.completed && (
            <ThemedText style={styles.checkmark} lightColor="#fff" darkColor="#000">
              ✓
            </ThemedText>
          )}
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.taskContent}
        onPress={handleToggle}
        activeOpacity={UI.opacity.pressed}
        accessibilityLabel={Messages.accessibility.taskDescription(task.description)}
      >
        <ThemedText
          style={[
            styles.taskDescription,
            task.completed && styles.completedTask,
          ]}
        >
          {task.description}
        </ThemedText>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleDelete}
        activeOpacity={UI.opacity.pressed}
        accessibilityLabel={Messages.accessibility.deleteTaskButton}
      >
        <ThemedText style={styles.deleteIcon} lightColor="#ff3b30" darkColor="#ff453a">
          ×
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: UI.spacing.md + 2,
    paddingHorizontal: UI.spacing.xl,
    marginVertical: UI.spacing.xs,
    marginHorizontal: UI.spacing.xl,
    borderRadius: UI.borderRadius.lg,
    minHeight: UI.taskItemMinHeight,
  },
  checkboxContainer: {
    marginRight: UI.spacing.md,
  },
  checkbox: {
    width: UI.checkboxSize,
    height: UI.checkboxSize,
    borderRadius: UI.checkboxSize / 2,
    borderWidth: UI.borderWidth.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontSize: UI.fontSize.sm,
    fontWeight: 'bold',
  },
  taskContent: {
    flex: 1,
    justifyContent: 'center',
  },
  taskDescription: {
    fontSize: UI.fontSize.md,
    lineHeight: 22,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    opacity: UI.opacity.completed,
  },
  deleteButton: {
    width: UI.deleteButtonSize,
    height: UI.deleteButtonSize,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: UI.spacing.sm,
  },
  deleteIcon: {
    fontSize: UI.iconSize.xl,
    lineHeight: UI.iconSize.xl,
    fontWeight: '300',
  },
});
