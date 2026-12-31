import { RoughLines } from "@/components/drawings/rough-lines";
import { colors } from "@/theme/tokens";

export function CrackedWindow() {
  return (
    <RoughLines
      color={colors.drawing.outline}
      strokeWidth={3.5}
      lines="M154 8L160 13.3L162.6 16.3L160.2 19.4L158.5 22.4L170 32"
      roughEdges="M152.8 9.4L158.3 14L159.3 15.6L160.4 16.5L160.8 16L160.3 16.9L158.8 17.9L155.9 22.1L160.8 27L162.5 27.8L163.6 29.3L165.2 30.1L168.7 33.5L171.2 30.6L167.3 27.7L166.3 26L163.2 24.1L160.6 21.7L160.1 21.8L160.6 21.8L161.4 20.1L164.6 16.9L163.7 13.9L160.4 11.6L158.1 8.8L155.2 6.7Z"
    />
  );
}
