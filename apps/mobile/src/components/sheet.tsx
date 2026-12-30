import { colors, radius, spacing } from "@/theme/tokens";
import { type ReactNode } from "react";
import { Modal, StyleSheet } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import Animated, { SlideInDown } from "react-native-reanimated";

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
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView behavior="padding" style={styles.backdrop}>
        <Animated.View
          entering={SlideInDown.duration(300)}
          style={styles.sheet}
        >
          {children}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(45, 28, 25, 0.5)",
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius[26],
    borderTopRightRadius: radius[26],
    padding: spacing[24],
    paddingBottom: spacing[32] * 2,
    marginBottom: -spacing[32],
    gap: spacing[16],
  },
});
