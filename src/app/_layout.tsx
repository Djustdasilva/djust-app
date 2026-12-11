import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen options={{ headerShown: false }} name="index" />
      <Stack.Screen options={{ title: "Sign In", headerShown: true }} name="signin" />
      <Stack.Screen options={{ headerShown: false }} name="(tab)" />
    </Stack>
  );
}