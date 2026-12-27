import { useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { css } from "react-native-reanimated";

import { CarIcon } from "@/components/icons/car-icon";
import { colors, spacing, typography } from "@/theme/tokens";

type LogoContainerProps = { size: "small" | "large" };

export function LogoContainer({ size }: LogoContainerProps) {
  const availableHeight = useRef(Infinity);
  const logoHeight = useRef(0);
  const [hasRoom, setHasRoom] = useState(true);
  const isLarge = size === "large";

  function updateHasRoom() {
    setHasRoom(availableHeight.current >= logoHeight.current);
  }

  return (
    <View
      style={styles.availableSpace}
      onLayout={(event) => {
        availableHeight.current = event.nativeEvent.layout.height;
        updateHasRoom();
      }}
    >
      <Animated.View
        style={[styles.logo, transitions.fade, { opacity: hasRoom ? 1 : 0 }]}
        onLayout={(event) => {
          logoHeight.current = event.nativeEvent.layout.height;
          updateHasRoom();
        }}
      >
        <CarIcon width={isLarge ? 150 : 112} color={colors.brandText} />
        <Text
          accessibilityRole="header"
          style={isLarge ? styles.largeName : styles.smallName}
        >
          Carly
        </Text>
      </Animated.View>
    </View>
  );
}

const transitions = css.create({
  fade: {
    transitionProperty: "opacity",
    transitionDuration: "200ms",
  },
});

const styles = StyleSheet.create({
  availableSpace: {
    flex: 1,
    justifyContent: "center",
    overflow: "hidden",
  },
  logo: {
    flexShrink: 0,
    alignItems: "center",
    gap: spacing[8],
  },
  smallName: {
    ...typography.headline,
    color: colors.brandText,
  },
  largeName: {
    ...typography.headline,
    fontSize: 44,
    lineHeight: 52,
    color: colors.brandText,
  },
});
