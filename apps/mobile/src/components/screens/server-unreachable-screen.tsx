import { StyleSheet, Text, View } from "react-native";

import { LogoCar } from "@/components/drawings/car/logo-car";
import { WindingRoad } from "@/components/drawings/roads/winding-road";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { colors, spacing, typography } from "@/theme/tokens";

type ServerUnreachableScreenProps = { onRetry: () => void };

export function ServerUnreachableScreen({
  onRetry,
}: ServerUnreachableScreenProps) {
  return (
    <ScreenContainer>
      <View style={styles.content}>
        <View style={styles.scene}>
          <WindingRoad width={430} />
          <View style={styles.car}>
            <LogoCar width={249} />
          </View>
        </View>
        <Text accessibilityRole="header" style={styles.headline}>
          Can&apos;t reach the server
        </Text>
        <Text style={styles.message}>Check your connection and try again.</Text>
        <View style={styles.button}>
          <PrimaryButton title="Try again" onPress={onRetry} />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[16],
  },
  scene: {
    width: 390,
  },
  car: {
    position: "absolute",
    left: 121,
    top: 9,
  },
  headline: {
    ...typography.headline,
    color: colors.text,
    textAlign: "center",
  },
  message: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
  },
  button: {
    alignSelf: "stretch",
  },
});
