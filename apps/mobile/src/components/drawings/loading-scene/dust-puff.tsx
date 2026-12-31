import Svg, { Path } from "react-native-svg";

import { RoughLines } from "@/components/drawings/rough-lines";
import { colors } from "@/theme/tokens";

type DustPuffProps = { width: number };

export function DustPuff({ width }: DustPuffProps) {
  return (
    <Svg width={width} height={width} viewBox="-20 -20 40 40" aria-hidden>
      <Path
        fill={colors.drawing.dust}
        d="M-12.4 7.3L-14 4.6L-13.9 3.3L-14.2 0.1L-15 -2.4L-13.9 -4.2L-11.6 -5.9L-7.1 -8.3L-4.8 -10L-3 -10.2L-1.1 -12.1L1.1 -12.4L4.4 -12.3L5.8 -10.6L7.7 -9.4L9.4 -7.9L16.1 -3.5L17.9 -2L19.1 0.3L17.8 4.6L17.4 7.3L15.6 8.9L13.3 10.1L11.4 10.6L9.9 10.8L6.7 10.6L4.2 10.8L-0.6 12.6L-2.2 11.6L-5.2 11.8L-7.5 10.7L-9.4 10.2Z"
      />
      <RoughLines
        color={colors.drawing.dustOutline}
        strokeWidth={4}
        lines="M13.8 6.1L10.4 8.2L2.5 9.1L-1.4 9.8L-5.4 10.2L-9.3 9.2L-12.7 7.2L-15.4 4.3L-17 0.7L-17.2 -3.3L-16.4 -5.1M-11 -9.8L-7.5 -11.8L-3.9 -13.5L0 -13.9L3.8 -12.6L13.7 -5.9L16.1 -2.4"
        roughEdges="M12.3 4.7L10 5.6L8.8 6.3L7.1 6.1L5.3 6.3L-2 7.5L-3.6 8.1L-5.1 8.4L-9.3 6.7L-11.9 5.1L-13 4L-13.4 3.9L-13.7 2.3L-14.7 1.1L-15.1 -0.3L-15 -2.9L-13.9 -4L-18.9 -6.3L-19.6 -4.2L-19.5 0.6L-18.1 4.6L-16.7 6.1L-16.3 7.1L-15 8.7L-13.1 9.7L-11.5 11L-9.5 11.8L-7.3 11.9L-5.2 12.7L-1.2 12.3L0.5 11.5L4 11.1L5.7 11.3L7.5 10.7L9.5 11L13.7 9.2L15.3 7.7ZM-9.7 -7.8L-8.1 -8.5L-6.8 -9.7L-5.2 -10.3L-3.9 -11.4L-2.5 -11.7L-1.1 -11.5L0.2 -11.6L1.4 -11L4.4 -10L5.5 -8.6L7.3 -7.9L10.4 -6L11.7 -4.7L13.9 -3.2L14.4 -1.8L18 -3L17.6 -5.3L15.9 -7.1L14.2 -8.3L10.8 -9.9L9.5 -11.1L7.9 -11.9L6.8 -13.5L1.1 -16.4L-3.5 -16.3L-7.5 -14.9L-8.9 -13.5L-10.6 -12.6L-12.1 -11.5Z"
      />
    </Svg>
  );
}
