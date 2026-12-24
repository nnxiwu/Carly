import { type Status } from "@carly/domain";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

import { colors, radius, spacing, typography } from "@/theme/tokens";

const statusDisplay: Record<
  Status,
  { label: string; icon: SymbolViewProps["name"] }
> = {
  overdue: {
    label: "Overdue",
    icon: {
      ios: "exclamationmark.triangle",
      android: "warning",
      web: "warning",
    },
  },
  "due-soon": {
    label: "Due soon",
    icon: { ios: "clock", android: "schedule", web: "schedule" },
  },
  ok: {
    label: "OK",
    icon: {
      ios: "checkmark.circle",
      android: "check_circle",
      web: "check_circle",
    },
  },
  unknown: {
    label: "Unknown",
    icon: { ios: "questionmark.circle", android: "help", web: "help" },
  },
};

type StatusBadgeProps = { status: Status };

export function StatusBadge({ status }: StatusBadgeProps) {
  const { label, icon } = statusDisplay[status];
  const statusColors = colors.status[status];

  return (
    <View style={[styles.badge, { backgroundColor: statusColors.background }]}>
      <SymbolView name={icon} size={14} tintColor={statusColors.text} />
      <Text style={[styles.label, { color: statusColors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: spacing[4],
    paddingHorizontal: spacing[8],
    paddingVertical: spacing[4],
    borderRadius: radius[8],
  },
  label: typography.label,
});
