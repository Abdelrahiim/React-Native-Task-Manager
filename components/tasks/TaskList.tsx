import { Messages, UI } from '@/constants';
import { useTasks } from '@/context/TaskContext';
import { Task } from '@/types/task';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { AddTaskForm } from './AddTaskForm';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  headerComponent?: React.ReactElement;
}

/**
 * Clean task list with empty state
 * Uses FlatList with ListHeaderComponent to avoid nested ScrollView
 */
export function TaskList({ headerComponent }: TaskListProps) {
  const { tasks } = useTasks();

  const renderTask = ({ item }: { item: Task }) => <TaskItem task={item} />;

  const renderEmptyState = () => (
    <ThemedView style={styles.emptyContainer}>
      <ThemedText type="subtitle" style={styles.emptyTitle}>
        {Messages.emptyTitle}
      </ThemedText>
      <ThemedText style={styles.emptyText}>
        {Messages.emptyDescription}
      </ThemedText>
    </ThemedView>
  );

  const renderHeader = () => (
    <>
      {headerComponent}
      <AddTaskForm />
    </>
  );

  return (
    <FlatList
      data={tasks}
      renderItem={renderTask}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      ListEmptyComponent={renderEmptyState}
      contentContainerStyle={tasks.length === 0 ? styles.emptyListContainer : styles.listContainer}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingVertical: UI.spacing.sm,
    paddingBottom: UI.spacing.xxl,
  },
  emptyListContainer: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: UI.spacing.xxl * 1.33,
    paddingVertical: UI.spacing.xxl * 2.67,
  },
  emptyTitle: {
    marginBottom: UI.spacing.sm,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    opacity: UI.opacity.subtle,
    fontSize: UI.fontSize.sm,
  },
});
