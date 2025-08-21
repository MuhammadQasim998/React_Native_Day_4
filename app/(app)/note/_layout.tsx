import { Stack } from 'expo-router';

export default function NoteLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="[id]"
        options={{
          headerShown: false, // Hide the default header
          title: '' // This ensures no title is shown if header becomes visible
        }}
      />
    </Stack>
  );
}
