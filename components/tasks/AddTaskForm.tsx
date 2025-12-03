import { Messages, UI } from "@/constants";
import { useKeyboard, useTaskActions } from "@/hooks";
import { useThemeColor } from "@/hooks/use-theme-color";
import React, { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

/**
 * Simple, clean form for adding new tasks
 * Uses custom hooks for better separation of concerns
 */
export function AddTaskForm() {
  const [taskDescription, setTaskDescription] = useState("");
  const { addTask } = useTaskActions();
  const { dismiss } = useKeyboard();
  const textColor = useThemeColor({}, "text");
  const tintColor = useThemeColor({}, "tint");
  const iconColor = useThemeColor({}, "icon");

  const handleAddTask = () => {
    const success = addTask(taskDescription);
    if (success) {
      setTaskDescription("");
      dismiss();
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.inputContainer, { borderColor: iconColor + '40' }]}>
        <TextInput
          style={[styles.input, { color: textColor }]}
          placeholder={Messages.addTaskPlaceholder}
          placeholderTextColor={iconColor}
          value={taskDescription}
          onChangeText={setTaskDescription}
          onSubmitEditing={handleAddTask}
          returnKeyType="done"
          accessibilityLabel={Messages.accessibility.taskInput}
        />
      </View>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: tintColor }]}
        onPress={handleAddTask}
        activeOpacity={UI.opacity.pressed}
        accessibilityLabel={Messages.accessibility.addTaskButton}
      >
        <ThemedText style={styles.buttonText} lightColor="#fff" darkColor="#000">
          {Messages.addTask}
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: UI.spacing.xl,
    paddingVertical: UI.spacing.md,
    marginBottom: UI.spacing.sm,
  },
  inputContainer: {
    borderWidth: UI.borderWidth.thin,
    borderRadius: UI.borderRadius.md,
    marginBottom: UI.spacing.md,
    paddingHorizontal: UI.spacing.lg,
    minHeight: UI.inputHeight,
    justifyContent: 'center',
  },
  input: {
    fontSize: UI.fontSize.md,
    paddingVertical: UI.spacing.md,
  },
  button: {
    borderRadius: UI.borderRadius.md,
    paddingVertical: UI.spacing.md + 2,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: UI.buttonHeight,
  },
  buttonText: {
    fontSize: UI.fontSize.md,
    fontWeight: '600',
  },
});
