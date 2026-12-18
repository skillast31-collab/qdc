import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ProgressoProvider } from '../estado/ProgressoContexto';

export default function RootLayout() {
  return (
    <ProgressoProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="inicio" />
        <Stack.Screen name="questao" />
      </Stack>
    </ProgressoProvider>
  );
}