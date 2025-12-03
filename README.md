# Task Manager - React Native App

A modern and intuitive Task Manager application built with React Native and Expo. This app features a clean, organized interface with comprehensive task statistics, icons, and smooth interactions.

## ✨ Features

- ✅ **Add Tasks**: Create new tasks with a modern input design and icons
- ✅ **Mark as Complete**: Toggle task completion with visual feedback and icons
- ✅ **Delete Tasks**: Remove tasks with confirmation dialog
- ✅ **Task Statistics**: View comprehensive stats including total, completed, pending tasks, and completion percentage
- ✅ **Progress Tracking**: Visual progress bar showing completion percentage
- ✅ **Task List**: View all tasks in a scrollable list with modern card design
- ✅ **Empty State**: Friendly message with icon when no tasks exist
- ✅ **Haptic Feedback**: Tactile feedback for all user interactions
- ✅ **Dark Mode Support**: Automatic theme switching based on system preferences
- ✅ **Modern Icons**: Beautiful Ionicons throughout the interface
- ✅ **Accessibility**: Full accessibility support with proper labels and roles

## 🏗️ Tech Stack

- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform and tooling
- **TypeScript**: Type-safe development
- **React Context API**: Native state management (no external dependencies)
- **Expo Haptics**: Tactile feedback for interactions
- **Ionicons**: Modern icon library via @expo/vector-icons

## 📁 Architecture

The app follows a clean, well-organized architecture with clear separation of concerns:

```
app/
  index.tsx              # Main screen component
  _layout.tsx            # Root layout with TaskProvider
context/
  TaskContext.tsx        # React Context for task state management
components/
  tasks/
    TaskItem.tsx         # Individual task card component
    TaskList.tsx         # Task list with FlatList
    AddTaskForm.tsx      # Modern input form with icons
  stats/
    TaskStats.tsx        # Task statistics dashboard
  ui/
    Card.tsx             # Reusable card component
  themed-text.tsx         # Themed text component
  themed-view.tsx         # Themed view component
types/
  task.ts                # TypeScript type definitions
constants/
  theme.ts               # Theme colors and styling constants
hooks/
  use-color-scheme.ts    # Color scheme hook
```

### State Management

The app uses **React Context API** for state management, providing a native React solution without external dependencies:

- `TaskProvider`: Wraps the app and provides task state
- `useTasks()`: Custom hook to access task operations and statistics
- `tasks`: Array of all tasks
- `addTask(description)`: Add a new task
- `toggleTask(id)`: Toggle task completion status
- `deleteTask(id)`: Remove a task
- `getStats()`: Get comprehensive task statistics

### Components

#### Task Components (`components/tasks/`)
- **TaskItem**: Displays a single task with modern checkbox, description, completion badge, and delete button
- **TaskList**: Renders all tasks using FlatList with empty state handling
- **AddTaskForm**: Modern input form with icons and validation

#### Statistics Components (`components/stats/`)
- **TaskStats**: Comprehensive statistics dashboard showing:
  - Total tasks count
  - Completed tasks count
  - Pending tasks count
  - Completion percentage
  - Visual progress bar

#### UI Components (`components/ui/`)
- **Card**: Reusable card component with shadow and modern styling

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn
- Expo CLI (optional, but recommended)
- iOS Simulator (for Mac) or Android Emulator, or Expo Go app on your device

### Installation

1. **Clone the repository** (or extract the project files)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

4. **Run on your preferred platform**:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan the QR code with Expo Go app on your device
   - Press `w` for web browser

### Alternative: Using Expo Go

1. Install the Expo Go app on your iOS or Android device
2. Run `npm start` or `npx expo start`
3. Scan the QR code displayed in the terminal with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## 📱 Usage

1. **Adding a Task**:
   - Type your task description in the modern input field at the top
   - Press "Add Task" button or press Enter/Return on the keyboard
   - The task will appear in the list below with a smooth animation

2. **Viewing Statistics**:
   - Check the statistics dashboard at the top to see:
     - Total number of tasks
     - Number of completed tasks
     - Number of pending tasks
     - Completion percentage with visual progress bar

3. **Completing a Task**:
   - Tap the checkbox or the task description to toggle completion
   - Completed tasks show a checkmark, completion badge, and are visually distinguished (strikethrough, reduced opacity)
   - Statistics update automatically

4. **Deleting a Task**:
   - Tap the trash icon on the right side of any task
   - Confirm deletion in the alert dialog

## 📚 Third-Party Libraries

### Core Dependencies

- **expo** (~54.0.25): Expo SDK for React Native development
- **react** (19.1.0): React library
- **react-native** (0.81.5): React Native framework
- **@expo/vector-icons** (^15.0.3): Icon library (Ionicons)
  - **Purpose**: Provides modern, beautiful icons throughout the app
  - **Why**: Consistent design, wide variety of icons, built into Expo

### Expo Modules

- **expo-haptics** (~15.0.7): Provides haptic feedback for user interactions
  - **Purpose**: Tactile feedback when toggling tasks or adding new ones
- **expo-router** (~6.0.15): File-based routing for navigation
- **expo-status-bar** (~3.0.8): Status bar styling
- **react-native-safe-area-context** (~5.6.0): Safe area handling for different devices

### Development Dependencies

- **typescript** (~5.9.2): TypeScript compiler
- **eslint** (^9.25.0): Code linting
- **@types/react** (~19.1.0): TypeScript definitions for React

## 🎨 Design Features

### Modern UI Elements

- **Card-based Design**: Tasks and statistics displayed in modern cards with shadows
- **Icon Integration**: Ionicons used throughout for better visual communication
- **Progress Visualization**: Visual progress bar showing completion percentage
- **Color-coded Statistics**: Different colors for different stat types
- **Smooth Animations**: Press animations and visual feedback
- **Responsive Layout**: Adapts to different screen sizes

### Dark Mode

- Automatic theme detection from system preferences
- Smooth theme transitions
- Proper contrast ratios for accessibility
- Consistent theming across all components

## 💻 Code Quality

- **TypeScript**: Full type safety throughout the application
- **Component Separation**: Clear separation of concerns with organized folder structure
- **Accessibility**: Proper accessibility labels and roles for screen readers
- **Error Handling**: Input validation and user-friendly error messages
- **Comments**: Well-documented code with JSDoc comments
- **Consistent Styling**: Centralized theme and spacing constants
- **No External State Management**: Uses native React Context API

## 🔑 Key React Native Concepts Demonstrated

- **Components**: Functional components with hooks
- **State Management**: React Context API for global state (no external libraries)
- **Styling**: StyleSheet API with modern design patterns
- **Lists**: FlatList for efficient list rendering
- **User Input**: TextInput for form handling
- **Touch Interactions**: Pressable for button-like interactions with feedback
- **Platform Differences**: Platform-specific code handling
- **Theming**: Light/dark mode support
- **Icons**: Using vector icons for modern UI

## 📁 Project Structure

```
task-manager/
├── app/                    # App screens (Expo Router)
│   ├── _layout.tsx         # Root layout with TaskProvider
│   └── index.tsx           # Main task manager screen
├── components/             # Reusable components
│   ├── tasks/              # Task-related components
│   │   ├── TaskItem.tsx    # Individual task card
│   │   ├── TaskList.tsx    # Task list component
│   │   └── AddTaskForm.tsx # Add task form
│   ├── stats/              # Statistics components
│   │   └── TaskStats.tsx   # Statistics dashboard
│   ├── ui/                 # UI components
│   │   └── Card.tsx        # Reusable card
│   └── ...                 # Other themed components
├── context/                # React Context providers
│   └── TaskContext.tsx     # Task state management
├── types/                  # TypeScript types
│   └── task.ts             # Task interface
├── constants/              # Constants and themes
│   └── theme.ts            # Color themes and spacing
├── hooks/                  # Custom hooks
├── assets/                 # Images and other assets
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## 🆚 Architecture Improvements

### Enhanced File Organization

- **Organized Components**: Components grouped by feature (tasks, stats, ui)
- **Clear Separation**: Clear separation between UI, business logic, and state
- **Scalable Structure**: Easy to add new features and components

### State Management

- **Native Solution**: Uses React Context API instead of external libraries
- **No Dependencies**: Reduces bundle size and complexity
- **Type-safe**: Full TypeScript support

### UI Enhancements

- **Modern Icons**: Ionicons throughout the interface
- **Statistics Dashboard**: Comprehensive task statistics
- **Progress Visualization**: Visual progress bar
- **Card Design**: Modern card-based layout with shadows
- **Better Visual Hierarchy**: Improved spacing and typography

## 🚀 Future Enhancements (Not Required)

Potential improvements that could be added:
- Persist tasks to local storage (AsyncStorage)
- Task categories or tags
- Task editing functionality
- Task due dates and reminders
- Task search and filtering
- Task sorting options
- Swipe gestures for delete
- Drag and drop reordering

## 📄 License

This project was created for a technical screening assessment.

## 📧 Contact

For questions or issues, please contact: eng@startchapterone.com
