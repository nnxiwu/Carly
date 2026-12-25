import { Pressable, StyleSheet, Text } from "react-native";

import { colors, typography } from "@/theme/tokens";

type SecondaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
};

export function SecondaryButton({
  title,
  onPress,
  disabled = false,
  accessibilityLabel = title,
}: SecondaryButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPress={onPress}
      style={styles.button}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...typography.label,
    color: colors.brandText,
  },
});
