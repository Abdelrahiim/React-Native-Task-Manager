import { useTasks } from "@/context/TaskContext";
import { useThemeColor } from "@/hooks/use-theme-color";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { Keyboard, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";

/**
 * Simple, clean form for adding new tasks
 */
export function AddTaskForm() {
  const [taskDescription, setTaskDescription] = useState("");
  const { addTask } = useTasks();
  const textColor = useThemeColor({}, "text");
  const tintColor = useThemeColor({}, "tint");
  const iconColor = useThemeColor({}, "icon");

  const handleAddTask = () => {
    const trimmedDescription = taskDescription.trim();

    if (trimmedDescription.length === 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    addTask(trimmedDescription);
    setTaskDescription("");
    Keyboard.dismiss();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.inputContainer, { borderColor: iconColor + '40' }]}>
        <TextInput
          style={[styles.input, { color: textColor }]}
          placeholder="Add a new task..."
          placeholderTextColor={iconColor}
          value={taskDescription}
          onChangeText={setTaskDescription}
          onSubmitEditing={handleAddTask}
          returnKeyType="done"
          accessibilityLabel="Task description input"
        />
      </View>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: tintColor }]}
        onPress={handleAddTask}
        activeOpacity={0.7}
        accessibilityLabel="Add task"
      >
        <ThemedText style={styles.buttonText} lightColor="#fff" darkColor="#000">
          Add
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 8,
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    paddingHorizontal: 16,
    minHeight: 50,
    justifyContent: 'center',
  },
  input: {
    fontSize: 16,
    paddingVertical: 12,
  },
  button: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
