import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useAuth } from "@/auth/auth-context";
import { useMaintenanceItems } from "@/api/use-maintenance-items";
import {
  formatDisplayDate,
  getDueDate,
  getLastDone,
  groupMaintenanceItems,
  type MaintenanceItem,
  type ServiceRecord,
  toDateString,
} from "@carly/domain";
import { useLogService } from "@/api/use-log-service";
import { useState } from "react";
import { useDeleteServiceRecord } from "@/api/use-delete-service-record";
import { ErrorMessage } from "@/components/error-message";
import { PrimaryButton } from "@/components/primary-button";
import { ScreenContainer } from "@/components/screen-container";
import { SecondaryButton } from "@/components/secondary-button";
import { StatusBadge } from "@/components/status-badge";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { SymbolView } from "expo-symbols";
import { TextField } from "@/components/text-field";
import { MaintenanceItemIcon } from "@/components/maintenance-item-icon";

export default function HomeScreen() {
  const { signOut } = useAuth();
  const { data, isPending, error, refetch, isRefetching } =
    useMaintenanceItems();
  const today = toDateString(new Date());

  if (isPending) {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <ActivityIndicator color={colors.brand} />
        </View>
      </ScreenContainer>
    );
  }

  if (error && !data) {
    return (
      <ScreenContainer>
        <View style={styles.centered}>
          <ErrorMessage message="Couldn't load your items. Please try again." />
          <PrimaryButton
            title="Try again"
            onPress={() => refetch()}
            isLoading={isRefetching}
          />
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.headline} accessibilityRole="header">
          Carly
        </Text>
        <SecondaryButton title="Sign out" onPress={() => signOut()} />
      </View>
      <SectionList
        sections={groupMaintenanceItems(data, today)}
        keyExtractor={(maintenanceItem) => maintenanceItem.id}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <View
            accessible
            accessibilityRole="header"
            style={styles.groupHeader}
          >
            {section.status ? (
              <StatusBadge status={section.status} />
            ) : (
              <Text style={styles.noDueDate}>No due date</Text>
            )}
          </View>
        )}
        renderItem={({ item }) => (
          <MaintenanceItemRow maintenanceItem={item} today={today} />
        )}
        onRefresh={refetch}
        refreshing={isRefetching}
      />
    </ScreenContainer>
  );
}

function MaintenanceItemRow({
  maintenanceItem,
  today,
}: {
  maintenanceItem: MaintenanceItem;
  today: string;
}) {
  const dueDate = getDueDate(maintenanceItem);
  const lastDone = getLastDone(maintenanceItem);

  const logService = useLogService();
  const [isLogSheetOpen, setIsLogSheetOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  function handleDoneToday() {
    logService.mutate({ maintenanceItemId: maintenanceItem.id, date: today });
  }

  let action;
  if (maintenanceItem.interval.type === "none") {
    action = (
      <PrimaryButton
        title="Done today"
        isLoading={logService.isPending}
        onPress={handleDoneToday}
      />
    );
  } else {
    action = (
      <PrimaryButton
        title="Log service"
        onPress={() => setIsLogSheetOpen(true)}
      />
    );
  }

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        aria-expanded={isExpanded}
        onPress={() => setIsExpanded(!isExpanded)}
        style={styles.cardHeader}
      >
        <MaintenanceItemIcon
          name={maintenanceItem.name}
          color={colors.brandText}
          width={32}
        />
        <View style={styles.cardText}>
          <Text style={styles.name}>{maintenanceItem.name}</Text>
          {dueDate && (
            <Text style={styles.caption}>
              Due date: {formatDisplayDate(dueDate)}
            </Text>
          )}
          <Text style={styles.caption}>
            Last done: {lastDone ? formatDisplayDate(lastDone) : "Never"}
          </Text>
        </View>
        <SymbolView
          name={
            isExpanded
              ? {
                  ios: "chevron.up",
                  android: "expand_less",
                  web: "expand_less",
                }
              : {
                  ios: "chevron.down",
                  android: "expand_more",
                  web: "expand_more",
                }
          }
          size={20}
          tintColor={colors.textMuted}
        />
      </Pressable>
      {action}
      {logService.error && (
        <ErrorMessage message="There has been an error. Please try again" />
      )}
      <Modal
        visible={isLogSheetOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsLogSheetOpen(false)}
      >
        <KeyboardAvoidingView behavior="padding" style={styles.sheetBackdrop}>
          <LogServiceForm
            maintenanceItem={maintenanceItem}
            today={today}
            onClose={() => setIsLogSheetOpen(false)}
          />
        </KeyboardAvoidingView>
      </Modal>
      {isExpanded && (
        <View style={styles.details}>
          {maintenanceItem.careNote && (
            <Text style={styles.body}>{maintenanceItem.careNote}</Text>
          )}
          {maintenanceItem.history.map((serviceRecord) => (
            <ServiceRecordRow
              key={serviceRecord.id}
              serviceRecord={serviceRecord}
            />
          ))}
        </View>
      )}
    </View>
  );
}

function LogServiceForm({
  maintenanceItem,
  today,
  onClose,
}: {
  maintenanceItem: MaintenanceItem;
  today: string;
  onClose: () => void;
}) {
  const logService = useLogService();
  const [date, setDate] = useState(today);
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  function handleSave() {
    if (date > today) {
      setFormError("The date can't be in the future");
      return;
    }
    setFormError(null);
    logService.mutate(
      {
        maintenanceItemId: maintenanceItem.id,
        date,
        notes: notes || undefined,
      },
      { onSuccess: onClose },
    );
  }

  return (
    <View style={styles.sheet}>
      <Text style={styles.name}>{maintenanceItem.name}</Text>
      <TextField
        value={date}
        onChangeText={setDate}
        label="Date"
        hint="YYYY-MM-DD"
        autoCapitalize="none"
      />
      <TextField value={notes} onChangeText={setNotes} label="Notes" />
      {formError && <ErrorMessage message={formError} />}
      {logService.error && (
        <ErrorMessage message="There has been an error. Please try again" />
      )}
      <PrimaryButton
        title="Save"
        isLoading={logService.isPending}
        onPress={handleSave}
      />
      <SecondaryButton
        title="Cancel"
        disabled={logService.isPending}
        onPress={onClose}
      />
    </View>
  );
}

function ServiceRecordRow({ serviceRecord }: { serviceRecord: ServiceRecord }) {
  const deleteServiceRecord = useDeleteServiceRecord();
  const displayDate = formatDisplayDate(serviceRecord.date);
  const [isDeleteSheetOpen, setIsDeleteSheetOpen] = useState(false);

  function handleDelete() {
    deleteServiceRecord.mutate(
      { serviceRecordId: serviceRecord.id },
      { onSuccess: () => setIsDeleteSheetOpen(false) },
    );
  }

  return (
    <View style={styles.serviceRecord}>
      <View style={styles.cardText}>
        <Text style={styles.body}>{displayDate}</Text>
        {serviceRecord.notes ? (
          <Text style={styles.caption}>{serviceRecord.notes}</Text>
        ) : null}
      </View>
      <SecondaryButton
        title="Delete"
        accessibilityLabel={`Delete service from ${displayDate}`}
        onPress={() => setIsDeleteSheetOpen(true)}
      />
      <Modal
        visible={isDeleteSheetOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsDeleteSheetOpen(false)}
      >
        <View style={styles.sheetBackdrop}>
          <View style={styles.sheet}>
            <Text style={styles.name}>Delete this service?</Text>
            <Text style={styles.body}>
              {displayDate}. This can't be undone.
            </Text>
            {deleteServiceRecord.error && (
              <ErrorMessage message="Couldn't delete this service. Please try again." />
            )}
            <PrimaryButton
              title="Delete"
              isLoading={deleteServiceRecord.isPending}
              onPress={handleDelete}
            />
            <SecondaryButton
              title="Cancel"
              disabled={deleteServiceRecord.isPending}
              onPress={() => setIsDeleteSheetOpen(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    gap: spacing[16],
    justifyContent: "center",
  },
  groupHeader: {
    marginTop: spacing[24],
    marginBottom: spacing[8],
  },
  noDueDate: {
    ...typography.label,
    color: colors.textMuted,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius[14],
    padding: spacing[16],
    marginBottom: spacing[12],
    gap: spacing[12],
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[12],
  },
  cardText: {
    flex: 1,
  },
  name: {
    ...typography.title,
    color: colors.text,
  },
  caption: {
    ...typography.caption,
    color: colors.textMuted,
  },
  details: {
    gap: spacing[12],
    paddingTop: spacing[12],
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  body: {
    ...typography.body,
    color: colors.text,
  },
  serviceRecord: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[12],
  },
  sheetBackdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(34, 28, 26, 0.4)",
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius[14],
    borderTopRightRadius: radius[14],
    padding: spacing[24],
    paddingBottom: spacing[32] * 2,
    marginBottom: -spacing[32],
    gap: spacing[16],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing[8],
  },
  headline: {
    ...typography.headline,
    color: colors.brandText,
  },
});
