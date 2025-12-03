export const AppConfig = {
  // Feature flags
  features: {
    hapticFeedback: true,
    keyboardDismiss: true,
    taskValidation: true,
  },
  
  // Validation rules
  validation: {
    minTaskLength: 1,
    maxTaskLength: 500,
  },
  
  // Performance settings
  performance: {
    listItemHeight: 56,
    estimatedListSize: 10,
  },
  
  // UI settings
  ui: {
    animationDuration: 200,
    debounceDelay: 300,
  },
} as const;

