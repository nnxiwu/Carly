import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

import { colors, radius, typography } from "@/theme/tokens";

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
};

export function PrimaryButton({
  title,
  onPress,
  isLoading = false,
}: PrimaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={styles.button}
      disabled={isLoading}
      accessibilityLabel={title}
      accessibilityState={{ disabled: isLoading, busy: isLoading }}
    >
      {isLoading ? (
        <ActivityIndicator color={colors.onBrand} />
      ) : (
        <Text style={styles.title}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    backgroundColor: colors.brand,
    borderRadius: radius[12],
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: typography.title.fontFamily,
    fontSize: typography.title.fontSize,
    lineHeight: typography.title.lineHeight,
    color: colors.onBrand,
  },
});
