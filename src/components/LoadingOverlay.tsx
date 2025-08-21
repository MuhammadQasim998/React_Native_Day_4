import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';

interface LoadingOverlayProps {
  message?: string;
  isVisible: boolean;
}

export function LoadingOverlay({ message, isVisible }: LoadingOverlayProps) {
  if (!isVisible) return null;

  return (
    <View style={styles.container}>
      <ThemedView style={styles.overlay}>
        <ActivityIndicator size="large" color="#007AFF" />
        {message && (
          <ThemedText style={styles.message}>{message}</ThemedText>
        )}
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    zIndex: 999,
  },
  overlay: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    minWidth: 150,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  message: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
  },
});
