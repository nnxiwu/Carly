import {
  AveriaSansLibre_400Regular,
  AveriaSansLibre_700Bold,
} from "@expo-google-fonts/averia-sans-libre";
import { Mansalva_400Regular } from "@expo-google-fonts/mansalva";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AuthProvider, useAuth } from "@/auth/auth-context";
import { ScreenContainer } from "@/components/screen-container";
import { spacing } from "@/theme/tokens";
import { PrimaryButton } from "@/components/primary-button";
import { ErrorMessage } from "@/components/error-message";
import { LoadingScreen } from "@/components/loading-screen";

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootNavigator() {
  const { status, retry } = useAuth();

  if (status === "loading") {
    return <LoadingScreen />;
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
  const [fontsLoaded, fontError] = useFonts({
    Mansalva_400Regular,
    AveriaSansLibre_400Regular,
    AveriaSansLibre_700Bold,
  });

  // If the fonts fail to load, carry on with the system font.
  const isReady = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (isReady) {
      SplashScreen.hide();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <KeyboardProvider>
          <RootNavigator />
        </KeyboardProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    gap: spacing[16],
    justifyContent: "center",
  },
});
