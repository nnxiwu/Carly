import { colors, radius, spacing, typography } from "@/theme/tokens";
import { getMaintenanceItemStatus, type MaintenanceItem } from "@carly/domain";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { StatusBadge } from "./status-badge";
import { MaintenanceItemIcon } from "./icons/maintenance-item-icon";
import { SymbolView } from "expo-symbols";

type NeedsAttentionCardProps = {
  maintenanceItem: MaintenanceItem;
  today: string;
  onLogService: (maintenanceItemId: string) => void;
};

export function NeedsAttentionCard({
  maintenanceItem,
  today,
  onLogService,
}: NeedsAttentionCardProps) {
  const status = getMaintenanceItemStatus(maintenanceItem, today);
  const isOverdue = status === "overdue";

  return (
    <View style={[styles.card, isOverdue && styles.overdueCard]}>
      <Text style={[styles.name, isOverdue && styles.overdueText]}>
        {maintenanceItem.name}
      </Text>
      {status && <StatusBadge status={status} />}
      <View style={styles.drawing}>
        <MaintenanceItemIcon
          name={maintenanceItem.name}
          color={isOverdue ? colors.onBrand : colors.brandText}
          width={76}
        />
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Log service for ${maintenanceItem.name}`}
        onPress={() => onLogService(maintenanceItem.id)}
        style={styles.logService}
      >
        <Text style={[styles.logServiceText, isOverdue && styles.overdueText]}>
          Log service
        </Text>
        <SymbolView
          name={{
            ios: "chevron.right",
            android: "chevron_right",
            web: "chevron_right",
          }}
          size={16}
          tintColor={isOverdue ? colors.onBrand : colors.text}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 168,
    padding: spacing[12],
    gap: spacing[4],
    borderRadius: radius[14],
    borderWidth: 1.5,
    borderColor: colors.brand,
    backgroundColor: colors.surface,
  },
  overdueCard: { backgroundColor: colors.brand },
  name: { ...typography.title, color: colors.text },
  overdueText: { color: colors.onBrand },
  drawing: { alignItems: "center", marginVertical: spacing[8] },
  logService: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
  },
  logServiceText: { ...typography.label, color: colors.text },
});
