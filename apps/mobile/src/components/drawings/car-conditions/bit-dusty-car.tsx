import { G, Path } from "react-native-svg";

import { BackWheel } from "@/components/drawings/car/back-wheel";
import { CarBody } from "@/components/drawings/car/car-body";
import { CarConditionFrame } from "@/components/drawings/car-conditions/car-condition-frame";
import { FrontWheel } from "@/components/drawings/car/front-wheel";
import { RoadMarkingLines } from "@/components/drawings/roads/road-markings";
import { RoofRack } from "@/components/drawings/car/roof-rack";
import { colors } from "@/theme/tokens";

type BitDustyCarProps = { width: number };

export function BitDustyCar({ width }: BitDustyCarProps) {
  return (
    <CarConditionFrame width={width}>
      <RoofRack />
      <CarBody />
      <FrontWheel />
      <BackWheel />
      <Path
        fill={colors.drawing.mud}
        d="M124.8 95.7L124.3 98.8L123.1 100.5L120.9 101.8L116.7 102.7L114.6 103.6L111.2 103.5L109.3 104.3L107.5 103.2L104 102.8L102.3 102.1L98.1 101.3L95 97.3L96 95L96 93.1L98.5 91.2L102.6 89.6L104.4 88.4L107.6 87.5L109.1 88.5L118.6 89.6L122 91.3Z"
      />
      <Path
        fill={colors.drawing.mud}
        d="M139.5 102.3L136.1 106.1L133.6 106.1L127.1 107.2L123.2 104.1L120.6 102.6L121.5 100.3L123.1 98.6L125.3 97.3L127.1 97.4L129.7 96.8L131.7 96.9L134.1 98.4L137 98.7L139 100Z"
      />
      <Path
        fill={colors.drawing.mud}
        d="M218.3 97.9L217.5 100.4L211.4 104.2L208.6 104.1L203.5 105.2L199 105.2L197.4 103.9L194.2 103.1L192.9 102.3L191.3 100.3L190.7 98.9L191.1 96.4L192.3 94.5L193.6 93.6L196.2 92.8L198.5 90.9L201.1 91.7L206.1 91.5L207.9 91L210.2 92.2L214.8 93.2L217.3 98.1Z"
      />
      <Path
        fill={colors.drawing.mud}
        d="M187.1 92.1L186.2 94.5L184.3 95.7L183.3 97.1L178 95.9L177.2 93.8L177.4 90.4L178.7 88.8L179.4 87.1L183.1 87.6L185.2 88.4L186.1 89.6L186.7 92.4Z"
      />
      <Path
        fill={colors.drawing.mud}
        d="M294.1 91.4L293.2 96.4L290.3 97.7L289.2 99.9L286.9 100.4L283.9 99.7L279.6 97.2L277.5 90.4L278.2 88.6L284.3 83.6L287 84.1L289.7 85.3L291.4 85.4L293.1 87.9L294.1 90.3Z"
      />
      <Path
        fill={colors.drawing.mud}
        d="M29.9 95.7L28.2 100L23.7 102.3L20.9 102.5L16.5 101.1L15.1 99.1L14.4 97.1L15.5 91.7L18.5 90.9L19.5 90L27.7 91.2L29.4 92.8L30.1 95Z"
      />
      <Path
        fill={colors.drawing.mud}
        d="M114 27.1L113 29.1L110.5 29.6L108.4 31L101.5 28.4L102.6 25.6L104.1 24L109.4 23.6L111.2 24.5L113.1 24.9Z"
      />
      <Path
        fill={colors.drawing.mud}
        d="M184.5 29.4L184.2 31.1L181.7 32.9L177 33.2L174.4 32L172.3 31.6L171.7 29.3L171.6 26.9L173.9 25.6L175.7 25.2L178.2 25.4L179.7 24.6L182.8 25.6L184.2 27.8Z"
      />
      <Path
        fill={colors.drawing.mud}
        d="M253.5 29.6L251.8 30.5L250.2 32.8L245.5 33.4L242.8 33L240.7 32.2L238.7 30.2L238.9 27.1L243.6 25L248.5 25.5L250.6 26.7Z"
      />
      <G transform="translate(-35.2 -138.9) scale(0.926)">
        <RoadMarkingLines />
      </G>
    </CarConditionFrame>
  );
}
