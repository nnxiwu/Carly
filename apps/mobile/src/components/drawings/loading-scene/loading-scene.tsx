import { StyleSheet, View } from "react-native";
import Animated, {
  css,
  cubicBezier,
  useReducedMotion,
} from "react-native-reanimated";

import { BirdBody } from "@/components/drawings/loading-scene/bird-body";
import { BirdWing } from "@/components/drawings/loading-scene/bird-wing";
import { BonnetLid } from "@/components/drawings/loading-scene/bonnet-lid";
import { BonnetRod } from "@/components/drawings/loading-scene/bonnet-rod";
import { BackWheel } from "@/components/drawings/car/back-wheel";
import { CarBody } from "@/components/drawings/car/car-body";
import { CarPart } from "@/components/drawings/car/car-part";
import { FrontWheel } from "@/components/drawings/car/front-wheel";
import { RoofRack } from "@/components/drawings/car/roof-rack";
import { DustPuff } from "@/components/drawings/loading-scene/dust-puff";
import { Engine } from "@/components/drawings/loading-scene/engine";
import { EngineBay } from "@/components/drawings/loading-scene/engine-bay";
import { StraightRoad } from "@/components/drawings/roads/straight-road";

const carWidth = 249;

const birds = [
  { width: 65, top: -143, restingX: 90, flyDelay: 500, flapDelay: 0 },
  { width: 50, top: -105, restingX: 176, flyDelay: 1050, flapDelay: -130 },
  { width: 56, top: -170, restingX: 259, flyDelay: 2900, flapDelay: -260 },
];

const dustPuffs = [
  { width: 28.6, left: 19.1, top: 54.6, rotate: "0deg", delay: 1600 },
  { width: 22.9, left: 16.2, top: 61, rotate: "40deg", delay: 2400 },
  { width: 25.7, left: 24.8, top: 53.1, rotate: "-25deg", delay: 3200 },
];

export function LoadingScene() {
  const isReducedMotion = useReducedMotion();
  const moving = isReducedMotion ? undefined : animations;

  return (
    <View style={styles.scene}>
      {birds.map(({ width, top, restingX, flyDelay, flapDelay }) => (
        <Animated.View
          key={flyDelay}
          style={[
            styles.bird,
            { top, transform: [{ translateX: restingX }] },
            moving?.fly,
            { animationDelay: flyDelay },
          ]}
        >
          <Animated.View style={[moving?.glide, { animationDelay: -flyDelay }]}>
            <BirdBody width={width} />
            <Animated.View
              style={[
                StyleSheet.absoluteFill,
                moving?.flap,
                { animationDelay: flapDelay },
              ]}
            >
              <BirdWing width={width} />
            </Animated.View>
          </Animated.View>
        </Animated.View>
      ))}

      <View style={styles.road}>
        <StraightRoad width={495} />
      </View>

      <View style={styles.car}>
        <Animated.View style={[styles.carBody, moving?.shudder]}>
          <CarPart width={carWidth}>
            <RoofRack />
            <CarBody />
          </CarPart>
          <Animated.View style={[StyleSheet.absoluteFill, moving?.appear]}>
            <Animated.View style={[styles.bonnetRod, moving?.raiseRod]}>
              <BonnetRod width={carWidth} />
            </Animated.View>
            <View style={StyleSheet.absoluteFill}>
              <EngineBay width={carWidth} />
            </View>
            <Animated.View style={[styles.engine, moving?.growEngine]}>
              <Engine width={carWidth} />
            </Animated.View>
            {dustPuffs.map(({ width, left, top, rotate, delay }) => (
              <Animated.View
                key={delay}
                style={[
                  styles.dustPuff,
                  { left, top },
                  moving?.puff,
                  { animationDelay: delay },
                ]}
              >
                <View style={{ transform: [{ rotate }] }}>
                  <DustPuff width={width} />
                </View>
              </Animated.View>
            ))}
            <Animated.View style={[styles.bonnetLid, moving?.openLid]}>
              <BonnetLid width={carWidth} />
            </Animated.View>
          </Animated.View>
        </Animated.View>
        <View style={StyleSheet.absoluteFill}>
          <CarPart width={carWidth}>
            <FrontWheel />
            <BackWheel />
          </CarPart>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    width: 390,
    height: 190,
  },
  bird: {
    position: "absolute",
    left: 0,
  },
  road: {
    position: "absolute",
    left: -45,
    top: 130,
  },
  car: {
    position: "absolute",
    left: 74.4,
    top: 9.5,
  },
  carBody: {
    transformOrigin: "75.45% 82.75%",
  },
  bonnetRod: {
    ...StyleSheet.absoluteFill,
    transformOrigin: "10.53% 55.22%",
  },
  engine: {
    ...StyleSheet.absoluteFill,
    transformOrigin: "17.14% 53.73%",
  },
  dustPuff: {
    position: "absolute",
    opacity: 0,
  },
  bonnetLid: {
    ...StyleSheet.absoluteFill,
    transformOrigin: "22.88% 45.69%",
    transform: [{ rotate: "74deg" }],
  },
});

const partEasing = cubicBezier(0.45, 0.05, 0.35, 1);

const animations = css.create({
  appear: {
    animationName: { from: { opacity: 0 }, to: { opacity: 1 } },
    animationDuration: 1,
    animationDelay: 300,
    animationFillMode: "both",
  },
  openLid: {
    animationName: {
      from: { transform: [{ rotate: "0deg" }] },
      to: { transform: [{ rotate: "74deg" }] },
    },
    animationDuration: 1200,
    animationDelay: 300,
    animationTimingFunction: partEasing,
    animationFillMode: "both",
  },
  growEngine: {
    animationName: {
      from: { transform: [{ scale: 0 }] },
      to: { transform: [{ scale: 1 }] },
    },
    animationDuration: 600,
    animationDelay: 700,
    animationTimingFunction: partEasing,
    animationFillMode: "both",
  },
  raiseRod: {
    animationName: {
      "0%": { opacity: 0, transform: [{ rotate: "64deg" }] },
      "8%": { opacity: 1, transform: [{ rotate: "64deg" }] },
      "100%": { opacity: 1, transform: [{ rotate: "0deg" }] },
    },
    animationDuration: 500,
    animationDelay: 1300,
    animationTimingFunction: partEasing,
    animationFillMode: "both",
  },
  puff: {
    animationName: {
      "0%": {
        opacity: 0,
        transform: [{ translateX: 0 }, { translateY: 3 }, { scale: 0.25 }],
      },
      "12%": {
        opacity: 1,
        transform: [{ translateX: -3 }, { translateY: -6 }, { scale: 0.6 }],
      },
      "55%": {
        opacity: 1,
        transform: [{ translateX: -14 }, { translateY: -30 }, { scale: 1.05 }],
      },
      "100%": {
        opacity: 0,
        transform: [{ translateX: -26 }, { translateY: -56 }, { scale: 1.4 }],
      },
    },
    animationDuration: 2400,
    animationTimingFunction: "ease-out",
    animationIterationCount: "infinite",
    animationFillMode: "both",
  },
  shudder: {
    animationName: {
      "0%": { transform: [{ rotate: "0deg" }] },
      "4%": { transform: [{ rotate: "-0.5deg" }] },
      "8%": { transform: [{ rotate: "0.35deg" }] },
      "12%": { transform: [{ rotate: "-0.45deg" }] },
      "16%": { transform: [{ rotate: "0.25deg" }] },
      "20%": { transform: [{ rotate: "-0.15deg" }] },
      "25%": { transform: [{ rotate: "0deg" }] },
      "33.3%": { transform: [{ rotate: "0deg" }] },
      "37%": { transform: [{ rotate: "-0.35deg" }] },
      "41%": { transform: [{ rotate: "0.25deg" }] },
      "45%": { transform: [{ rotate: "-0.2deg" }] },
      "50%": { transform: [{ rotate: "0deg" }] },
      "66.6%": { transform: [{ rotate: "0deg" }] },
      "70%": { transform: [{ rotate: "-0.6deg" }] },
      "74%": { transform: [{ rotate: "0.4deg" }] },
      "78%": { transform: [{ rotate: "-0.4deg" }] },
      "82%": { transform: [{ rotate: "0.2deg" }] },
      "87%": { transform: [{ rotate: "0deg" }] },
      "100%": { transform: [{ rotate: "0deg" }] },
    },
    animationDuration: 2400,
    animationDelay: 1600,
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
  },
  fly: {
    animationName: {
      from: { transform: [{ translateX: 440 }] },
      to: { transform: [{ translateX: -90 }] },
    },
    animationDuration: 5400,
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
    animationFillMode: "both",
  },
  glide: {
    animationName: {
      from: { transform: [{ translateY: -4 }, { rotate: "-3deg" }] },
      to: { transform: [{ translateY: 6 }, { rotate: "4deg" }] },
    },
    animationDuration: 950,
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
    animationDirection: "alternate",
  },
  flap: {
    animationName: {
      from: { transform: [{ scaleY: 1 }] },
      to: { transform: [{ scaleY: -0.75 }] },
    },
    animationDuration: 200,
    animationTimingFunction: "ease-in-out",
    animationIterationCount: "infinite",
    animationDirection: "alternate",
  },
});
