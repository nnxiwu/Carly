import { StyleSheet, Text, View } from "react-native";
import { CarIcon } from "@/components/icons/car-icon";
import { colors, spacing, typography } from "@/theme/tokens";
import Animated, { css, useReducedMotion } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

export function LoadingScreen() {
  const isReducedMotion = useReducedMotion();

  return (
    <View accessible accessibilityLabel="loading" style={styles.container}>
      <View style={styles.scene}>
        <Animated.View style={!isReducedMotion ? animations.bounce : undefined}>
          <CarIcon color={colors.brandText} width={164} />
          <Animated.View
            style={[
              styles.spokes,
              styles.frontSpokes,
              !isReducedMotion && animations.spin,
            ]}
          >
            <Spokes />
          </Animated.View>
          <Animated.View
            style={[
              styles.spokes,
              styles.backSpokes,
              !isReducedMotion && animations.spin,
            ]}
          >
            <Spokes />
          </Animated.View>
        </Animated.View>
        <View style={styles.road}>
          <Animated.View style={!isReducedMotion ? animations.road : undefined}>
            <Svg width={264} height={4} viewBox="0 0 264 4">
              <Path
                d="M0 2 L264 2"
                stroke={colors.brandText}
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeDasharray="12 10"
              />
            </Svg>
          </Animated.View>
        </View>
      </View>
      <Text style={styles.name}>Carly</Text>
      <Text style={styles.message}>checking under the bonnet...</Text>
    </View>
  );
}

function Spokes() {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18">
      <Path
        d="M9 1.5 L9 16.5 M1.5 9 L16.5 9"
        stroke={colors.brandText}
        strokeWidth={2.7}
        strokeLinecap="round"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[16],
    backgroundColor: colors.background,
  },
  name: {
    ...typography.headline,
    fontSize: 44,
    lineHeight: 52,
    color: colors.brandText,
  },
  message: {
    ...typography.note,
    color: colors.textMuted,
  },
  scene: {
    alignItems: "center",
    gap: spacing[4],
  },
  road: {
    width: 236,
    overflow: "hidden",
  },
  spokes: {
    position: "absolute",
    top: 51,
  },
  backSpokes: {
    left: 33.4,
  },
  frontSpokes: {
    left: 116.7,
  },
});

const animations = css.create({
  bounce: {
    animationName: {
      from: { transform: [{ translateY: 0 }, { rotateZ: "0deg" }] },
      to: { transform: [{ translateY: -3 }, { rotateZ: "-0.6deg" }] },
    },
    animationDuration: "500ms",
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
    animationDirection: "alternate",
  },
  road: {
    animationName: {
      from: { transform: [{ translateX: 0 }] },
      to: { transform: [{ translateX: -22 }] },
    },
    animationDuration: "500ms",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },
  spin: {
    animationName: {
      from: { transform: [{ rotateZ: "0deg" }] },
      to: { transform: [{ rotateZ: "360deg" }] },
    },
    animationDuration: "700ms",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },
});
