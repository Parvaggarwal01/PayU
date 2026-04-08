import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../hooks/useAuth';
import { useThemeStore } from '../stores/themeStore';
import { Colors } from '../constants/colors';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  const { session, initialized } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const { isDark } = useThemeStore();

  useEffect(() => {
    if (!initialized) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      // Redirect to sign-in page
      router.replace('/(auth)/sign-in');
    } else if (session && inAuthGroup) {
      // Redirect to tabs
      router.replace('/(tabs)/');
    }
  }, [session, initialized, segments]);

  if (!initialized) return null; // Or a splash screen loader

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="modal/add-transaction" 
          options={{ presentation: 'modal', headerShown: false }} 
        />
        <Stack.Screen 
          name="modal/transaction-detail" 
          options={{ presentation: 'modal', headerShown: false }} 
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
