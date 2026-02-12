import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Semua page di app/ akan dibungkus stack ini */}
    </Stack>
  );
}
