// app/_layout.tsx
import React, { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    const t = setTimeout(() => {
      SplashScreen.hideAsync();
    }, 3500); // 3.5 seconds (change to 3000 or 4000)

    return () => clearTimeout(t);
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
