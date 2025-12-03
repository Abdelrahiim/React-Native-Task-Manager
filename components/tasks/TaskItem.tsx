import { useTasks } from '@/context/TaskContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Task } from '@/types/task';
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';

interface TaskItemProps {
  task: Task;
}

/**
 * Clean, minimal task item component
 */
export function TaskItem({ task }: TaskItemProps) {
  const { toggleTask, deleteTask } = useTasks();
  const iconColor = useThemeColor({}, 'icon');
  const tintColor = useThemeColor({}, 'tint');

  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleTask(task.id);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      `Delete "${task.description}"?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            deleteTask(task.id);
          },
        },
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={handleToggle}
        activeOpacity={0.7}
        accessibilityLabel={task.completed ? 'Mark task as incomplete' : 'Mark task as complete'}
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
        activeOpacity={0.7}
        accessibilityLabel={`Task: ${task.description}`}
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
        activeOpacity={0.7}
        accessibilityLabel="Delete task"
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
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginVertical: 4,
    marginHorizontal: 20,
    borderRadius: 12,
    minHeight: 56,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  taskContent: {
    flex: 1,
    justifyContent: 'center',
  },
  taskDescription: {
    fontSize: 16,
    lineHeight: 22,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  deleteButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  deleteIcon: {
    fontSize: 24,
    lineHeight: 24,
    fontWeight: '300',
  },
});
