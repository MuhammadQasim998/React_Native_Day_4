import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePathname, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { BackHandler, Platform } from 'react-native';

export function useNavigationState() {
  const segments = useSegments();
  const router = useRouter();
  const pathname = usePathname();
  const [isRestoringState, setIsRestoringState] = useState(true);

  // Save navigation state when it changes
  useEffect(() => {
    if (!isRestoringState && pathname) {
      AsyncStorage.setItem('lastRoute', pathname).catch(console.error);
    }
  }, [pathname, isRestoringState]);

  // Restore navigation state on mount
  useEffect(() => {
    const restoreState = async () => {
      try {
        const lastRoute = await AsyncStorage.getItem('lastRoute');
        if (lastRoute && lastRoute !== pathname) {
          router.replace(lastRoute);
        }
      } catch (error) {
        console.error('Error restoring navigation state:', error);
      } finally {
        setIsRestoringState(false);
      }
    };

    restoreState();
  }, []);

  // Handle back button behavior
  useEffect(() => {
    const handleBackButton = () => {
      if (segments[0] === '(app)') {
        // If we're in a note detail screen, go back to the list
        if (segments.includes('note')) {
          router.back();
          return true;
        }
        // If we're in a tab screen, exit the app
        if (segments.includes('(tabs)')) {
          return false;
        }
        // For other app screens, go back to tabs
        router.replace('/(app)/(tabs)');
        return true;
      }
      return false;
    };

    if (Platform.OS === 'android') {
      BackHandler.addEventListener('hardwareBackPress', handleBackButton);
      return () => {
        BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
      };
    }
  }, [segments]);

  return {
    isRestoringState,
    currentRoute: pathname,
  };
}
