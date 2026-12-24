import {
  AveriaSansLibre_400Regular,
  AveriaSansLibre_700Bold,
} from "@expo-google-fonts/averia-sans-libre";
import { Mansalva_400Regular } from "@expo-google-fonts/mansalva";
import { useFonts } from "expo-font";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import {
  ActivityIndicator,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { AuthProvider, useAuth } from "@/auth/auth-context";
import { ScreenContainer } from "@/components/screen-container";
import { colors, spacing } from "@/theme/tokens";
import { PrimaryButton } from "@/components/primary-button";
import { ErrorMessage } from "@/components/error-message";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootNavigator() {
  const { status, retry } = useAuth();

  if (status === "loading") {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <ActivityIndicator color={colors.brand} />
        </View>
      </ScreenContainer>
    );
  }

  if (status === "unreachable") {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <ErrorMessage message="Can't reach the server. Check your connection and try again." />
          <PrimaryButton title="Try again" onPress={() => retry()} />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={status === "signedIn"}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={status === "signedOut"}>
        <Stack.Screen name="(auth)/sign-in" />
        <Stack.Screen name="(auth)/register" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded, fontError] = useFonts({
    Mansalva_400Regular,
    AveriaSansLibre_400Regular,
    AveriaSansLibre_700Bold,
  });

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <QueryClientProvider client={queryClient}>
        <AnimatedSplashOverlay />
        <AuthProvider>
          <RootNavigator />
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    gap: spacing[16],
    justifyContent: "center",
  },
});
