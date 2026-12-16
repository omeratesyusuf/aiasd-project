import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="create-event"
        options={{ title: 'Etkinlikler' }}
      />
      <Stack.Screen
        name="agenda"
        options={{ title: 'Antrenman Ajandas?' }}
      />
      <Stack.Screen
        name="chat"
        options={{ title: 'SportSync AI' }}
      />
      <Stack.Screen
        name="explore"
        options={{ title: 'Ke?fet' }}
      />
    </Stack>
  );
}
