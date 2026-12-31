import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { css } from "react-native-reanimated";

import { CarlyWordmark } from "@/components/drawings/carly-wordmark";
import { LogoCar } from "@/components/drawings/car/logo-car";
import { RoadMarkings } from "@/components/drawings/roads/road-markings";
import { spacing } from "@/theme/tokens";

type LogoContainerProps = { size: "small" | "large" };

const logoWidths = {
  small: { carWidth: 168, wordmarkWidth: 115 },
  large: { carWidth: 236, wordmarkWidth: 159 },
};

export function LogoContainer({ size }: LogoContainerProps) {
  const availableHeight = useRef(Infinity);
  const logoHeight = useRef(0);
  const [hasRoom, setHasRoom] = useState(true);
  const { carWidth, wordmarkWidth } = logoWidths[size];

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
        accessible
        accessibilityRole="header"
        accessibilityLabel="Carly"
        style={[styles.logo, transitions.fade, { opacity: hasRoom ? 1 : 0 }]}
        onLayout={(event) => {
          logoHeight.current = event.nativeEvent.layout.height;
          updateHasRoom();
        }}
      >
        <View>
          <LogoCar width={carWidth} />
          <RoadMarkings width={carWidth} />
        </View>
        <CarlyWordmark width={wordmarkWidth} />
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
    gap: spacing[4],
  },
});
