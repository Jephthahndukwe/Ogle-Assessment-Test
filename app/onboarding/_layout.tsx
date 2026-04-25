import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack>
      <Stack.Screen name="SignIn" options={{ headerShown: false }} />
      <Stack.Screen name="Slides" options={{ headerShown: false }} />
      <Stack.Screen name="Cityselection" options={{ headerShown: false }} />
      <Stack.Screen name="Locationpermission" options={{ headerShown: false }} />
      <Stack.Screen name="Notificationpermission" options={{ headerShown: false }} />
      <Stack.Screen name="CreateAccount" options={{ headerShown: false }} />
      <Stack.Screen name="CreatePassword" options={{ headerShown: false }} />
      <Stack.Screen name="Firsttimebuyer" options={{ headerShown: false }} />
      <Stack.Screen name="HomeSearchPrefs" options={{ headerShown: false }} />
      <Stack.Screen name="Workingwithagent" options={{ headerShown: false }} />
      <Stack.Screen name="Financing" options={{ headerShown: false }} />
    </Stack>
  );
}