import { StyleSheet, Text, View } from "react-native";

import { CarIcon } from "@/components/icons/car-icon";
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
        <CarIcon width={150} color={colors.brandText} />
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
  headline: {
    ...typography.headline,
    color: colors.brandText,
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
