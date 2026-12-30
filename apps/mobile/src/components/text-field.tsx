import { colors, radius, spacing, typography } from "@/theme/tokens";
import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";

type TextFieldProps = TextInputProps & { label: string; hint?: string };

export function TextField({
  label,
  hint,
  secureTextEntry,
  ...inputProps
}: TextFieldProps) {
  const [isHidden, setIsHidden] = useState(true);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {hint && <Text style={styles.hint}>{hint}</Text>}
      <View style={[styles.inputRow, isFocused && styles.inputRowFocused]}>
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={hint}
          {...inputProps}
          secureTextEntry={secureTextEntry && isHidden}
          style={styles.input}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {secureTextEntry && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isHidden ? "Show password" : "Hide password"}
            onPress={() => setIsHidden(!isHidden)}
            style={styles.toggle}
          >
            <Text style={styles.toggleText}>{isHidden ? "Show" : "Hide"}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[4],
  },
  label: {
    ...typography.title,
    color: colors.text,
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
  },
  input: {
    flex: 1,
    minHeight: 47,
    paddingHorizontal: spacing[12],
    color: colors.text,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    outlineStyle: "solid",
    outlineWidth: 0,
  },
  inputRow: {
    borderWidth: 1.5,
    borderRadius: radius[14],
    borderColor: colors.fieldBorder,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
  },
  inputRowFocused: {
    outlineStyle: "solid",
    outlineWidth: 2,
    outlineColor: colors.brand,
  },
  toggle: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: spacing[12],
  },
  toggleText: {
    ...typography.label,
    color: colors.brandText,
  },
});
