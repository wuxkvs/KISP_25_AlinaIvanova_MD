import { Stack } from 'expo-router';
import { MoodProvider } from '../../context/MoodContext';

export default function RootLayout() {
  return (
    <MoodProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </MoodProvider>
  );
}
