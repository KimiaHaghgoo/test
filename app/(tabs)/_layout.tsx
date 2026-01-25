import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: "Home" }} />

      {/* hide these from the bottom tabs */}
      <Tabs.Screen name="explore" options={{ href: null }} />
      <Tabs.Screen name="parent-login" options={{ href: null }} />
    </Tabs>
  );
}
