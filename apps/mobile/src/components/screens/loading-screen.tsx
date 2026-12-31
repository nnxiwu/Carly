import { StyleSheet, Text, View } from "react-native";
import Animated, { css, useReducedMotion } from "react-native-reanimated";
import { CarlyWordmark } from "@/components/drawings/carly-wordmark";
import { LoadingScene } from "@/components/drawings/loading-scene/loading-scene";
import { colors, spacing, typography } from "@/theme/tokens";

export function LoadingScreen() {
  const isReducedMotion = useReducedMotion();

  return (
    <View accessible accessibilityLabel="loading" style={styles.container}>
      <View style={styles.scene}>
        <LoadingScene />
      </View>
      <CarlyWordmark width={142} />
      <View style={styles.message}>
        <Text style={styles.messageText}>checking under the bonnet.</Text>
        <Animated.Text
          style={[styles.messageText, !isReducedMotion && animations.secondDot]}
        >
          .
        </Animated.Text>
        <Animated.Text
          style={[styles.messageText, !isReducedMotion && animations.thirdDot]}
        >
          .
        </Animated.Text>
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
    overflow: "hidden",
    backgroundColor: colors.background,
  },
  scene: {
    marginTop: 130,
  },
  message: {
    flexDirection: "row",
  },
  messageText: {
    ...typography.note,
    color: colors.textMuted,
  },
});

const animations = css.create({
  secondDot: {
    animationName: {
      "0%": { opacity: 0 },
      "22%": { opacity: 1 },
      "100%": { opacity: 1 },
    },
    animationDuration: 1800,
    animationTimingFunction: "step-end",
    animationIterationCount: "infinite",
  },
  thirdDot: {
    animationName: {
      "0%": { opacity: 0 },
      "42%": { opacity: 1 },
      "100%": { opacity: 1 },
    },
    animationDuration: 1800,
    animationTimingFunction: "step-end",
    animationIterationCount: "infinite",
  },
});
