import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import Animated, {
  css,
  cubicBezier,
  useReducedMotion,
} from "react-native-reanimated";

import { colors, radius, typography } from "@/theme/tokens";

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  isOnBrand?: boolean;
};

export function PrimaryButton({
  title,
  onPress,
  isLoading = false,
  isOnBrand = false,
}: PrimaryButtonProps) {
  const isReducedMotion = useReducedMotion();
  const pressedStyle = isReducedMotion ? styles.dimmed : styles.shrunk;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={isLoading}
      accessibilityLabel={title}
      accessibilityState={{ disabled: isLoading, busy: isLoading }}
    >
      {({ pressed }) => (
        <Animated.View
          style={[
            styles.button,
            isOnBrand && styles.buttonOnBrand,
            transitions.press,
            pressed && pressedStyle,
          ]}
        >
          {isLoading ? (
            <ActivityIndicator
              color={isOnBrand ? colors.brandText : colors.onBrand}
            />
          ) : (
            <Text style={[styles.title, isOnBrand && styles.titleOnBrand]}>
              {title}
            </Text>
          )}
        </Animated.View>
      )}
    </Pressable>
  );
}

const transitions = css.create({
  press: {
    transitionProperty: ["transform", "opacity"],
    transitionDuration: "120ms",
    transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
  },
});

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    backgroundColor: colors.brand,
    borderRadius: radius[12],
    alignItems: "center",
    justifyContent: "center",
    opacity: 1,
    transform: [{ scale: 1 }],
  },
  shrunk: {
    transform: [{ scale: 0.97 }],
  },
  dimmed: {
    opacity: 0.8,
  },
  title: {
    fontFamily: typography.title.fontFamily,
    fontSize: typography.title.fontSize,
    lineHeight: typography.title.lineHeight,
    color: colors.onBrand,
  },
  buttonOnBrand: {
    backgroundColor: colors.onBrand,
  },
  titleOnBrand: {
    color: colors.brand,
  },
});
