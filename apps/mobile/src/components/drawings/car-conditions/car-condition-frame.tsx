import { type ReactNode } from "react";
import Svg from "react-native-svg";

type CarConditionFrameProps = { width: number; children: ReactNode };

export function CarConditionFrame({ width, children }: CarConditionFrameProps) {
  return (
    <Svg
      width={width}
      height={width * (258 / 430)}
      viewBox="-50 -82 430 258"
      aria-hidden
    >
      {children}
    </Svg>
  );
}
