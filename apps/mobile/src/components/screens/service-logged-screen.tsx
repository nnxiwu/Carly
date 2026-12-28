import {
  formatDisplayDate,
  getDueDate,
  type MaintenanceItem,
} from "@carly/domain";
import { StyleSheet, Text, View } from "react-native";

import { MaintenanceItemIcon } from "@/components/icons/maintenance-item-icon";
import { colors, spacing, typography } from "@/theme/tokens";
import { PrimaryButton } from "../primary-button";

type ServiceLoggedScreenProps = {
  maintenanceItem: MaintenanceItem;
  onClose: () => void;
};

export function ServiceLoggedScreen({
  maintenanceItem,
  onClose,
}: ServiceLoggedScreenProps) {
  const dueDate = getDueDate(maintenanceItem);

  return (
    <View style={styles.container}>
      <MaintenanceItemIcon
        name={maintenanceItem.name}
        color={colors.onBrand}
        width={118}
      />
      <Text accessibilityRole="header" style={styles.headline}>
        nice one!
      </Text>
      <Text style={styles.message}>{maintenanceItem.name} logged.</Text>
      {dueDate && (
        <Text style={styles.dueDate}>
          Next check due {formatDisplayDate(dueDate)}.
        </Text>
      )}
      <View style={styles.button}>
        <PrimaryButton title="Back to my car" isOnBrand onPress={onClose} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[8],
    paddingHorizontal: spacing[16],
    backgroundColor: colors.brand,
  },
  headline: {
    ...typography.headline,
    fontSize: 48,
    lineHeight: 60,
    color: colors.onBrand,
    textAlign: "center",
  },
  message: {
    ...typography.title,
    color: colors.onBrand,
    textAlign: "center",
  },
  dueDate: {
    ...typography.caption,
    color: colors.onBrandMuted,
    textAlign: "center",
  },
  button: {
    alignSelf: "stretch",
    marginTop: spacing[24],
  },
});
