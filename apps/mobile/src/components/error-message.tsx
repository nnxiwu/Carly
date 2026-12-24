import { colors, spacing, typography } from "@/theme/tokens";
import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

type ErrorMessageProps = {
  message: string;
};

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <View accessibilityRole="alert" style={styles.container}>
      <SymbolView
        name={{
          ios: "exclamationmark.circle.fill",
          android: "error",
          web: "error",
        }}
        size={16}
        tintColor={colors.error}
      />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[8],
  },
  message: {
    ...typography.label,
    color: colors.error,
    flexShrink: 1,
  },
});
