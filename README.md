# Task Manager - React Native App

A clean and intuitive Task Manager application built with React Native and Expo. This app allows users to add tasks, mark them as complete, and delete them with a simple, easy-on-the-eyes interface.

## ✨ Features

- ✅ **Add Tasks**: Create new tasks with a clean input field
- ✅ **Mark as Complete**: Toggle task completion status with visual feedback
- ✅ **Delete Tasks**: Remove tasks with confirmation dialog
- ✅ **Task List**: View all tasks (both complete and incomplete) in a scrollable list
- ✅ **Empty State**: Friendly message when no tasks exist
- ✅ **Haptic Feedback**: Tactile feedback for user interactions
- ✅ **Dark Mode Support**: Automatic theme switching based on system preferences
- ✅ **Accessibility**: Full accessibility support with proper labels and roles

## 🏗️ Tech Stack

- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform and tooling
- **TypeScript**: Type-safe development
- **React Context API**: Native state management (no external dependencies)
- **Expo Haptics**: Tactile feedback for interactions

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** or **yarn** package manager
- **Expo CLI** (optional, but recommended for better development experience)
- **iOS Simulator** (for Mac) or **Android Emulator**, or **Expo Go** app on your device

### Installation Steps

1. **Clone or download the repository**
   ```bash
   # If using git
   git clone <repository-url>
   cd task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

4. **Run on your preferred platform**
   
   Once the development server starts, you'll see a QR code and options:
   - Press `i` to open in **iOS Simulator** (Mac only)
   - Press `a` to open in **Android Emulator**
   - Press `w` to open in **Web Browser**
   - Scan the **QR code** with Expo Go app on your physical device

### Using Expo Go (Recommended for Physical Devices)

1. **Install Expo Go** on your iOS or Android device:
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Scan the QR code**:
   - **iOS**: Open the Camera app and scan the QR code
   - **Android**: Open the Expo Go app and tap "Scan QR code"

## 📱 How to Use the App

### Adding a Task

1. Type your task description in the input field at the top of the screen
2. Press the **"Add"** button or press **Enter/Return** on the keyboard
3. The task will appear in the list below immediately
4. You'll feel a haptic feedback (vibration) confirming the task was added

### Completing a Task

1. Tap the **checkbox** on the left side of any task, or
2. Tap the **task description** itself
3. The task will be marked as complete with:
   - A checkmark in the checkbox
   - Strikethrough text
   - Reduced opacity
4. You'll feel a light haptic feedback when toggling

### Deleting a Task

1. Tap the **×** button on the right side of any task
2. A confirmation dialog will appear asking "Delete [task description]?"
3. Tap **"Delete"** to confirm or **"Cancel"** to dismiss
4. You'll feel a medium haptic feedback when deleting

### Special Instructions

- **Keyboard**: The keyboard will automatically dismiss after adding a task
- **Empty State**: When you have no tasks, you'll see a friendly message prompting you to add your first task
- **Dark Mode**: The app automatically switches between light and dark themes based on your device settings
- **Accessibility**: The app is fully accessible with proper labels for screen readers

## 📁 Project Structure

```
task-manager/
├── app/                    # Expo Router screens
│   ├── _layout.tsx         # Root layout with TaskProvider
│   └── index.tsx           # Main task manager screen
├── components/             # Reusable UI components
│   ├── tasks/              # Task-related components
│   │   ├── AddTaskForm.tsx # Add task form
│   │   ├── TaskItem.tsx    # Individual task component
│   │   ├── TaskList.tsx    # Task list component
│   │   └── index.ts        # Barrel export
│   ├── themed-text.tsx      # Themed text component
│   └── themed-view.tsx     # Themed view component
├── context/                # React Context providers
│   └── TaskContext.tsx     # Task state management
├── hooks/                  # Custom React hooks
│   ├── useHaptics.ts       # Haptic feedback hook
│   ├── useKeyboard.ts      # Keyboard management hook
│   ├── useTaskActions.ts   # Task operations hook
│   └── index.ts            # Barrel export
├── constants/              # App-wide constants
│   ├── theme.ts            # Color themes and fonts
│   ├── ui.ts               # UI dimensions and spacing
│   ├── messages.ts         # User-facing text
│   └── index.ts            # Barrel export
├── types/                  # TypeScript type definitions
│   ├── task.ts             # Task interface
│   └── index.ts            # Barrel export
├── utils/                  # Utility functions
│   └── taskUtils.ts        # Task-related utilities
├── config/                 # App configuration
│   └── app.config.ts       # Feature flags and settings
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## 🏛️ Architecture

### State Management

The app uses **React Context API** for state management (no external dependencies):

- **TaskProvider**: Wraps the app and provides task state
- **useTasks()**: Custom hook to access task operations
- **Operations**:
  - `addTask(description)`: Add a new task
  - `toggleTask(id)`: Toggle task completion status
  - `deleteTask(id)`: Remove a task

### Components

- **AddTaskForm**: Input form with validation for adding new tasks
- **TaskItem**: Displays a single task with checkbox, description, and delete button
- **TaskList**: Renders all tasks using FlatList with empty state handling

### Custom Hooks

- **useHaptics()**: Provides consistent haptic feedback patterns
- **useKeyboard()**: Manages keyboard visibility and dismissal
- **useTaskActions()**: Task operations with integrated haptic feedback

## 📚 Third-Party Libraries

### Core Dependencies

- **expo** (~54.0.25): Expo SDK for React Native development
- **react** (19.1.0): React library
- **react-native** (0.81.5): React Native framework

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
- **Styling**: StyleSheet API with consistent theme constants
- **Lists**: FlatList for efficient list rendering
- **User Input**: TextInput for form handling
- **Touch Interactions**: TouchableOpacity for button-like interactions
- **Platform Differences**: Platform-specific code handling (iOS/Android)
- **Theming**: Light/dark mode support

## 🎨 Design Principles

- **Clean & Minimal**: Simple, easy-on-the-eyes interface
- **Consistent Spacing**: Centralized UI constants for consistent layout
- **Visual Feedback**: Haptic feedback and visual states for all interactions
- **Accessibility First**: Proper labels and roles throughout
- **Dark Mode Ready**: Automatic theme switching

## 🚀 Available Scripts

- `npm start`: Start the Expo development server
- `npm run android`: Start the app on Android emulator
- `npm run ios`: Start the app on iOS simulator
- `npm run web`: Start the app in web browser
- `npm run lint`: Run ESLint to check code quality

## 🐛 Troubleshooting

### Common Issues

1. **"Metro bundler" errors**: 
   - Clear cache: `npx expo start -c`
   - Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

2. **QR code not scanning**:
   - Ensure your device and computer are on the same Wi-Fi network
   - Try using the tunnel option: `npx expo start --tunnel`

3. **TypeScript errors**:
   - Run `npm install` to ensure all dependencies are installed
   - Check that TypeScript version matches: `npm list typescript`

## 📄 License

This project was created for a technical screening assessment.

## 📧 Contact

For questions or issues, please contact: eng@startchapterone.com
