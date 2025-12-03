import { TaskList } from '@/components/tasks';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Messages, UI } from '@/constants';
import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Main Task Manager Screen
 * Clean, simple interface focused on task management
 * Uses FlatList instead of ScrollView to avoid nested VirtualizedList warning
 */
export default function TaskManagerScreen() {
  const headerComponent = (
    <ThemedView style={styles.header}>
      <View style={styles.headerRow}>
        <ThemedText type="title" style={styles.title}>
          {Messages.appTitle}
        </ThemedText>
      </View>
    </ThemedView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <TaskList headerComponent={headerComponent} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: UI.spacing.xl,
    paddingVertical: UI.spacing.lg,
    marginBottom: UI.spacing.xs,
    paddingTop: UI.spacing.sm + UI.spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: UI.fontSize.xxl,
    fontWeight: '700',
  },
});
