import { colors, radius, spacing } from "@/theme/tokens";
import { type ReactNode } from "react";
import { Modal, StyleSheet, View } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";

type SheetProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function Sheet({ isOpen, onClose, children }: SheetProps) {
  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView behavior="padding" style={styles.backdrop}>
        <View style={styles.sheet}>{children}</View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(34, 28, 26, 0.4)",
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius[14],
    borderTopRightRadius: radius[14],
    padding: spacing[24],
    paddingBottom: spacing[32] * 2,
    marginBottom: -spacing[32],
    gap: spacing[16],
  },
});
