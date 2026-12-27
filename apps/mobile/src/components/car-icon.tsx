import Svg, { Circle, Path } from "react-native-svg";

type CarIconProps = { color: string; width: number };

// Decorative: always shown next to text, so screen readers skip it.
export function CarIcon({ color, width }: CarIconProps) {
  return (
    <Svg
      width={width}
      height={width * (62 / 120)}
      viewBox="0 0 120 62"
      fill="none"
      stroke={color}
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {/* body */}
      <Path d="M9 43 L9 35 Q10 29 20 28 L34 26.5 Q42 14 56 13 L77 13 Q88 14 96 25.5 L107 28 Q114 30 114 37 L114 43" />
      {/* windows */}
      <Path d="M41 26 Q46 18 55 17.5 L65 17.5 L65 26 Z" />
      <Path d="M71 17.5 L77 17.5 Q85 18.5 90 26 L71 26 Z" />
      {/* underside */}
      <Path d="M22 43 L19 43 M40 43 L82 43 M101 43 L114 43" />
      {/* wheels */}
      <Circle cx={31} cy={44} r={8.5} />
      <Circle cx={92} cy={44} r={8.5} />
      <Circle cx={31} cy={44} r={2.2} />
      <Circle cx={92} cy={44} r={2.2} />
      {/* headlight */}
      <Path d="M110 33 L114 33" strokeWidth={2.6} />
    </Svg>
  );
}
