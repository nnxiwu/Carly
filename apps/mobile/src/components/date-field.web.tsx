import { colors, radius, spacing, typography } from "@/theme/tokens";
import { StyleSheet, Text, View } from "react-native";
import { type DateFieldProps } from "@/components/date-field";

export function DateField({
  label,
  value,
  onChange,
  maximumDate,
}: DateFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <input
        type="date"
        aria-label={label}
        value={value}
        max={maximumDate}
        onChange={(event) => onChange(event.target.value)}
        style={inputStyle}
      />
    </View>
  );
}

const inputStyle = {
  minHeight: 44,
  padding: `0 ${spacing[12]}px`,
  border: `1px solid ${colors.fieldBorder}`,
  borderRadius: radius[10],
  backgroundColor: colors.surface,
  color: colors.text,
  fontFamily: typography.body.fontFamily,
  fontSize: typography.body.fontSize,
};

const styles = StyleSheet.create({
  container: { gap: spacing[4] },
  label: { ...typography.label, color: colors.text },
});
