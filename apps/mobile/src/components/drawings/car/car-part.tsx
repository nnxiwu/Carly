import { type ReactNode } from "react";
import Svg, { G } from "react-native-svg";

type CarPartProps = { width: number; children: ReactNode };

export function CarPart({ width, children }: CarPartProps) {
  return (
    <Svg
      width={width}
      height={width * (204 / 376)}
      viewBox="20 100 376 204"
      aria-hidden
    >
      <G transform="translate(38 150) scale(1.08)">{children}</G>
    </Svg>
  );
}
