import { Path } from "react-native-svg";

type RoughLinesProps = {
  color: string;
  strokeWidth: number;
  lines: string;
  roughEdges: string;
};

export function RoughLines({
  color,
  strokeWidth,
  lines,
  roughEdges,
}: RoughLinesProps) {
  return (
    <>
      <Path
        d={lines}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d={roughEdges} fill={color} fillRule="evenodd" />
    </>
  );
}
