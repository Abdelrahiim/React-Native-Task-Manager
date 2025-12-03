import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { ThemedView } from '../themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

/**
 * Card component provides a modern card container with shadow
 */
export function Card({ children, style }: CardProps) {
  const backgroundColor = useThemeColor({}, 'background');
  const shadowColor = useThemeColor({}, 'icon');

  return (
    <ThemedView style={[styles.card, { backgroundColor, shadowColor }, style]}>
      {children}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
});

