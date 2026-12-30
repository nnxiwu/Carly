import {
  Pressable,
  ScrollView,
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
import { NeedsAttentionCard } from "@/components/needs-attention-card";
import { MaintenanceItemIcon } from "@/components/icons/maintenance-item-icon";
import { LoadingScreen } from "@/components/screens/loading-screen";
import { Sheet } from "@/components/sheet";
import { DateField } from "@/components/date-field";
import { ServiceLoggedScreen } from "@/components/screens/service-logged-screen";

type Overlay = {
  type: "log-service-form" | "service-logged-screen";
  maintenanceItemId: string;
};

export default function HomeScreen() {
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const { signOut } = useAuth();
  const { data, isPending, error, refetch, isRefetching } =
    useMaintenanceItems();
  const today = toDateString(new Date());

  function openLogServiceForm(maintenanceItemId: string) {
    setOverlay({ type: "log-service-form", maintenanceItemId });
  }

  function openServiceLoggedScreen(maintenanceItemId: string) {
    setOverlay({ type: "service-logged-screen", maintenanceItemId });
  }

  if (isPending) {
    return <LoadingScreen />;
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

  const overlayMaintenanceItem = data.find(
    (maintenanceItem) => maintenanceItem.id === overlay?.maintenanceItemId,
  );
  if (overlayMaintenanceItem && overlay?.type === "service-logged-screen") {
    return (
      <ServiceLoggedScreen
        maintenanceItem={overlayMaintenanceItem}
        onClose={() => setOverlay(null)}
      />
    );
  }

  const maintenanceItemGroups = groupMaintenanceItems(data, today);
  const needsAttentionGroups = maintenanceItemGroups.filter(
    (group) => group.status === "overdue" || group.status === "due-soon",
  );

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.headline} accessibilityRole="header">
          Carly
        </Text>
        <SecondaryButton title="Sign out" onPress={() => signOut()} />
      </View>
      <SectionList
        sections={maintenanceItemGroups}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.needsAttention}>
            <Text style={styles.headline} accessibilityRole="header">
              {needsAttentionGroups.length
                ? "Needs a look"
                : "Nothing due soon"}
            </Text>
            {needsAttentionGroups.length > 0 && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.cards}
                contentContainerStyle={styles.cardsContent}
              >
                {needsAttentionGroups
                  .flatMap((group) => group.data)
                  .map((maintenanceItem) => (
                    <NeedsAttentionCard
                      key={maintenanceItem.id}
                      maintenanceItem={maintenanceItem}
                      today={today}
                      onLogService={openLogServiceForm}
                    />
                  ))}
              </ScrollView>
            )}
          </View>
        }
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
          <MaintenanceItemRow
            maintenanceItem={item}
            today={today}
            onLogged={openServiceLoggedScreen}
          />
        )}
        onRefresh={refetch}
        refreshing={isRefetching}
      />
      <Sheet
        isOpen={overlay?.type === "log-service-form"}
        onClose={() => setOverlay(null)}
      >
        {overlayMaintenanceItem && (
          <LogServiceForm
            maintenanceItem={overlayMaintenanceItem}
            today={today}
            onClose={() => setOverlay(null)}
            onLogged={openServiceLoggedScreen}
          />
        )}
      </Sheet>
    </ScreenContainer>
  );
}

function MaintenanceItemRow({
  maintenanceItem,
  today,
  onLogged,
}: {
  maintenanceItem: MaintenanceItem;
  today: string;
  onLogged: (maintenanceItemId: string) => void;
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
      <Sheet isOpen={isLogSheetOpen} onClose={() => setIsLogSheetOpen(false)}>
        <LogServiceForm
          maintenanceItem={maintenanceItem}
          today={today}
          onClose={() => setIsLogSheetOpen(false)}
          onLogged={onLogged}
        />
      </Sheet>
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
  onLogged,
}: {
  maintenanceItem: MaintenanceItem;
  today: string;
  onClose: () => void;
  onLogged: (maintenanceItemId: string) => void;
}) {
  const logService = useLogService(onLogged);
  const [date, setDate] = useState(today);
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  function handleSave() {
    if (!date) {
      setFormError("Choose a date");
      return;
    }
    if (date > today) {
      setFormError("The date can't be in the future");
      return;
    }
    setFormError(null);
    logService.mutate({
      maintenanceItemId: maintenanceItem.id,
      date,
      notes: notes || undefined,
    });
  }

  return (
    <>
      <Text style={styles.name}>{maintenanceItem.name}</Text>
      <DateField
        label="Date"
        value={date}
        onChange={setDate}
        maximumDate={today}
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
    </>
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
      <Sheet
        isOpen={isDeleteSheetOpen}
        onClose={() => setIsDeleteSheetOpen(false)}
      >
        <Text style={styles.name}>Delete this service?</Text>
        <Text style={styles.body}>{displayDate}. This can't be undone.</Text>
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
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    gap: spacing[16],
    justifyContent: "center",
  },
  list: { marginHorizontal: -spacing[16] },
  listContent: { paddingHorizontal: spacing[16] },
  needsAttention: { gap: spacing[12] },
  cards: { marginHorizontal: -spacing[16] },
  cardsContent: { paddingHorizontal: spacing[16], gap: spacing[12] },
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
