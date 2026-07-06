import { Stack } from 'expo-router';

export default function EditLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="biodata" />
      <Stack.Screen name="education" />
      <Stack.Screen name="activities" />
      <Stack.Screen name="cv" />
    </Stack>
  );
}
