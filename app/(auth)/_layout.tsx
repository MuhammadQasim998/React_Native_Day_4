import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack } from 'expo-router';
import { useEffect } from 'react';

export default function AuthLayout() {
  // Clear any existing auth token when entering auth layout
  useEffect(() => {
    AsyncStorage.removeItem('authToken');
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: 'white' },
      }}
    />
  );
}