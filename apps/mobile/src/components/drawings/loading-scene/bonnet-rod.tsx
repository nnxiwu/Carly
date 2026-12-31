import { G } from "react-native-svg";

import { CarPart } from "@/components/drawings/car/car-part";
import { RoughLines } from "@/components/drawings/rough-lines";
import { colors } from "@/theme/tokens";

type BonnetRodProps = { width: number };

export function BonnetRod({ width }: BonnetRodProps) {
  return (
    <CarPart width={width}>
      <G transform="translate(20 58)">
        <RoughLines
          color={colors.drawing.metal}
          strokeWidth={4}
          lines="M0 4L7 -46"
          roughEdges="M2.5 4.3L2.5 2.5L3 0.8L2.7 -1.1L3.4 -2.8L3.3 -4.6L3.8 -6.4L3.9 -8.2L4.5 -9.9L4.4 -11.7L5.2 -13.5L5.5 -15.2L5.4 -18.9L6 -20.6L5.7 -22.5L6.8 -25.9L6.9 -29.6L7.4 -31.3L8.4 -36.6L8.2 -38.5L8.9 -40.2L9.1 -45.6L9.5 -45.6L4.6 -46.3L4.2 -46.3L4.3 -44.5L3.8 -42.7L3.8 -40.9L3 -37.4L3.1 -33.7L2.4 -32L2.8 -30.1L2.3 -28.4L2.1 -24.8L1.7 -23L1 -21.3L0.8 -19.5L0.9 -17.7L0 -16L0.2 -14.1L0 -10.5L-0.6 -8.8L-0.6 -7L-1.2 -5.3L-1.2 -3.4L-1.6 0.1L-2.4 3.7Z"
        />
      </G>
    </CarPart>
  );
}
