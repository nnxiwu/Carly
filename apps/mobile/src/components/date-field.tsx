import { colors, typography } from "@/theme/tokens";
import { parseDateString, toDateString } from "@carly/domain";
import { DateTimePicker } from "@expo/ui/community/datetime-picker";
import { StyleSheet, Text, View } from "react-native";

export type DateFieldProps = {
  label: string;
  value: string;
  onChange: (date: string) => void;
  maximumDate: string;
};

export function DateField({
  label,
  value,
  onChange,
  maximumDate,
}: DateFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <DateTimePicker
        mode="date"
        themeVariant="light"
        display="compact"
        accentColor={colors.brand}
        value={parseDateString(value)}
        maximumDate={parseDateString(maximumDate)}
        onValueChange={(_event, selectedDate) =>
          onChange(toDateString(selectedDate))
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
  },
  label: {
    ...typography.title,
    color: colors.text,
  },
});
