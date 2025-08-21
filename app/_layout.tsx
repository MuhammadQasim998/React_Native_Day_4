import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { AuthProvider } from '../src/hooks/AuthContext';
import { NotesProvider } from '../src/hooks/NotesContext';

export default function Layout() {
  return (
    <AuthProvider>
      <NotesProvider>
        <PaperProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </PaperProvider>
      </NotesProvider>
    </AuthProvider>
  );
}