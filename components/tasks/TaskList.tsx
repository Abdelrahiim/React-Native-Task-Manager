import { useTasks } from '@/context/TaskContext';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Task } from '@/types/task';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { TaskItem } from './TaskItem';

/**
 * Clean task list with empty state
 */
export function TaskList() {
  const { tasks } = useTasks();
  const iconColor = useThemeColor({}, 'icon');

  const renderTask = ({ item }: { item: Task }) => <TaskItem task={item} />;

  const renderEmptyState = () => (
    <ThemedView style={styles.emptyContainer}>
      <ThemedText type="subtitle" style={styles.emptyTitle}>
        No tasks yet
      </ThemedText>
      <ThemedText style={styles.emptyText}>
        Add a task above to get started
      </ThemedText>
    </ThemedView>
  );

  return (
    <FlatList
      data={tasks}
      renderItem={renderTask}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={renderEmptyState}
      contentContainerStyle={tasks.length === 0 ? styles.emptyListContainer : styles.listContainer}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingVertical: 8,
  },
  emptyListContainer: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  emptyTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    opacity: 0.6,
    fontSize: 14,
  },
});
