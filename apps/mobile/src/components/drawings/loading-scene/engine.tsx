import { ClipPath, Defs, G, Path } from "react-native-svg";

import { CarPart } from "@/components/drawings/car/car-part";
import { RoughLines } from "@/components/drawings/rough-lines";
import { colors } from "@/theme/tokens";

type EngineProps = { width: number };

export function Engine({ width }: EngineProps) {
  return (
    <CarPart width={width}>
      <Defs>
        <ClipPath id="above-engine-bay-edge">
          <Path d="M-60 -80H120V22L70 44L12 68L-60 99Z" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#above-engine-bay-edge)">
        <G transform="translate(43 49) rotate(-24)">
          <Path
            fill={colors.drawing.engineCap}
            d="M-8.9 -14.1L-8 -16.5L-6.1 -17.2L-3.8 -17.3L-1.1 -16.9L-0.4 -14.5L-0.1 -12.2L-0.4 -10L-0.3 -7.7L-0.9 -5.9L-3.7 -4.9L-5.9 -4.8L-8.3 -5.5L-9.2 -10.5L-8.8 -12.4Z"
          />
          <RoughLines
            color={colors.drawing.outline}
            strokeWidth={3.7}
            lines="M-9 -14L-6.8 -16.9L-2.8 -16.9L-0.1 -14.6L0 -10.6L-0.3 -6.6L-3.6 -5L-7.6 -5.4L-9 -8.9Z"
            roughEdges="M-6.8 -13.7L-7.1 -14.8L-5.4 -14.8L-3.7 -15.3L-2.5 -15.1L-2.5 -13.8L-1.8 -12.3L-2.4 -10.5L-2.5 -8.8L-1.9 -7.5L-3.1 -6.9L-4.6 -7.4L-6.1 -6.9L-6.8 -7.7L-7 -9L-6.3 -10.8ZM-11.1 -14.3L-10.6 -17L-7.9 -18.4L-5.6 -19L-1.2 -18.6L1.4 -17.1L2 -14.4L1.8 -12.3L2.2 -10.5L1.8 -8.7L1.6 -6.3L0 -3.9L-2.5 -2.8L-6.8 -2.8L-9.5 -4L-11.3 -6.5L-11.5 -10.8Z"
          />
          <Path
            fill={colors.drawing.engine}
            d="M-12.8 -5.8L-12.4 -8L-10.1 -8.8L-7.8 -9L-0.2 -8.8L2.1 -9.3L6.6 -8.7L9 -8.6L10.9 -7.7L10.6 -0.1L11.2 2.3L8.9 3.6L6.6 4.1L4.4 3.7L1.9 4.4L-0.3 3.9L-2.9 4.3L-5 4.1L-7.5 4.2L-9.7 3.9L-12.4 2.9L-12.9 1.2L-12.9 -1.5L-13.2 -3.6Z"
          />
          <RoughLines
            color={colors.drawing.outline}
            strokeWidth={3.9}
            lines="M-13 -6L-10.8 -8.9L5.2 -9L9.2 -8.7L11 -5.6L11 -1.6L10.7 2.4L7.4 4L-8.6 4L-12.3 2.9L-13 -0.9Z"
            roughEdges="M-10.8 -5.7L-10.6 -6.5L-9.4 -7.2L-7.7 -6.7L-5.9 -7.1L-4.1 -7L-2.3 -7.2L-0.5 -6.8L4.9 -6.5L6.7 -6.9L8 -6.5L8.6 -6.6L8.4 -6.1L8.8 -4.9L9.2 -1.3L8.6 0.4L9.2 1.6L8.7 1.9L6.2 2.2L4.4 2.2L2.6 1.8L0.8 2.5L-1 2.3L-6.4 2.3L-8.2 1.8L-10.6 1.8L-11.1 0.4L-10.5 -5ZM-15.2 -6.3L-14.6 -9L-12.1 -10.9L-9.6 -11.4L-7.7 -10.9L-5.9 -11L-4.1 -11.4L-2.3 -10.9L-0.5 -11.4L1.3 -11.3L3.1 -11.7L4.9 -11L6.8 -10.9L9 -11.1L11.7 -9.9L13.5 -7.3L13.1 -3.1L13.4 -1.3L12.9 0.6L13 3.2L10.9 5.6L8.2 5.7L6.2 6.2L4.4 5.9L2.6 6.1L-1 5.9L-2.8 5.6L-4.6 6L-8.2 5.8L-10.2 6.1L-13 5.6L-14.7 3L-14.7 0.5L-15 -1.4L-15.6 -3.2Z"
          />
        </G>
      </G>
    </CarPart>
  );
}
