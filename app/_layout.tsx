import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';


export default function RootLayout() {
  const colorScheme = useColorScheme();
  
  const [fontsLoaded] = useFonts({
    'Roboto-Black': require('@/assets/fonts/static/Roboto-Black.ttf'),
    'Roboto-BlackItalic': require('@/assets/fonts/static/Roboto-BlackItalic.ttf'),
    'Roboto-Bold': require('@/assets/fonts/static/Roboto-Bold.ttf'),
    'Roboto-BoldItalic': require('@/assets/fonts/static/Roboto-BoldItalic.ttf'),
    'Roboto-ExtraBold': require('@/assets/fonts/static/Roboto-ExtraBold.ttf'),
    'Roboto-ExtraBoldItalic': require('@/assets/fonts/static/Roboto-ExtraBoldItalic.ttf'),
    'Roboto-ExtraLight': require('@/assets/fonts/static/Roboto-ExtraLight.ttf'),
    'Roboto-ExtraLightItalic': require('@/assets/fonts/static/Roboto-ExtraLightItalic.ttf'),
    'Roboto-Italic': require('@/assets/fonts/static/Roboto-Italic.ttf'),
    'Roboto-Light': require('@/assets/fonts/static/Roboto-Light.ttf'),
    'Roboto-LightItalic': require('@/assets/fonts/static/Roboto-LightItalic.ttf'),
    'Roboto-Medium': require('@/assets/fonts/static/Roboto-Medium.ttf'),
    'Roboto-MediumItalic': require('@/assets/fonts/static/Roboto-MediumItalic.ttf'),
    'Roboto-Regular': require('@/assets/fonts/static/Roboto-Regular.ttf'),
    'Roboto-SemiBold': require('@/assets/fonts/static/Roboto-SemiBold.ttf'),
    'Roboto-SemiBoldItalic': require('@/assets/fonts/static/Roboto-SemiBoldItalic.ttf'),
    'Roboto-Thin': require('@/assets/fonts/static/Roboto-Thin.ttf'),
    'Roboto-ThinItalic': require('@/assets/fonts/static/Roboto-ThinItalic.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="auth/SignIn" options={{ headerShown: false }} />
        <Stack.Screen name="screens/AllListings" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
