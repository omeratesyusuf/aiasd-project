import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false, title: 'Ana Sayfa' }}
      />
      <Stack.Screen
        name="create-event"
        options={{ title: 'Etkinlikler' }}
      />
      <Stack.Screen
        name="agenda"
        options={{ title: 'Antrenman Ajandası' }}
      />
      <Stack.Screen
        name="chat"
        options={{ title: 'SportSync AI' }}
      />
      <Stack.Screen
        name="explore"
        options={{ title: 'Keşfet' }}
      />
    </Stack>
  );
}
