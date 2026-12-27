import { type ReactNode } from "react";
import Svg, { Circle, Path, Rect } from "react-native-svg";

type IconProps = { color: string; width: number };

// Decorative: always shown next to the item's name, so screen readers skip it.
function PartSvg({
  color,
  width,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <Svg
      width={width}
      height={width}
      viewBox="0 0 64 64"
      fill="none"
      stroke={color}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </Svg>
  );
}

export function BrakePadsIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Circle cx={30} cy={34} r={22} />
      <Circle cx={30} cy={34} r={8} />
      <Circle cx={30} cy={20} r={1.6} />
      <Circle cx={43} cy={30} r={1.6} />
      <Circle cx={38} cy={46} r={1.6} />
      <Circle cx={21} cy={46} r={1.6} />
      <Circle cx={17} cy={30} r={1.6} />
      <Path d="M44 12 Q60 18 60 34 Q60 44 54 50 L48 44 Q52 40 52 34 Q52 22 40 18 Z" />
    </PartSvg>
  );
}

export function TyreIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Circle cx={30} cy={32} r={24} />
      <Circle cx={30} cy={32} r={13} />
      <Circle cx={30} cy={32} r={3} />
      <Path
        d="M30 8 L30 12 M30 52 L30 56 M6 32 L10 32 M50 32 L54 32 M13 15 L16 18 M44 46 L47 49 M13 49 L16 46 M44 18 L47 15"
        strokeWidth={2.4}
      />
      <Path d="M52 10 L52 2 M49 5 L55 5" strokeWidth={2.4} />
    </PartSvg>
  );
}

export function OilIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Path d="M10 26 L40 26 L46 32 L46 52 L10 52 Z" />
      <Path d="M46 36 L58 26 L60 29 L48 42" />
      <Path d="M18 26 L18 20 L28 20 L28 26" />
      <Path d="M59 38 Q62 44 59 46 Q56 44 59 38 Z" strokeWidth={2.4} />
      <Path d="M16 40 L36 40" strokeWidth={2.4} />
    </PartSvg>
  );
}

export function BatteryIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Rect x={8} y={20} width={48} height={32} rx={5} />
      <Path d="M16 20 L16 13 L24 13 L24 20 M40 20 L40 13 L48 13 L48 20" />
      <Path d="M17 36 L23 36 M20 33 L20 39 M41 36 L47 36" strokeWidth={2.6} />
    </PartSvg>
  );
}

export function FuelIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Rect x={10} y={10} width={28} height={44} rx={4} />
      <Rect x={15} y={16} width={18} height={12} rx={2} />
      <Path d="M38 24 L46 24 Q50 24 50 30 L50 46 Q50 50 54 50 Q58 50 58 46 L58 20 L52 14" />
      <Path d="M6 54 L42 54" />
    </PartSvg>
  );
}

export function CoolantIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Path d="M27 33 L27 13 Q27 8 32 8 Q37 8 37 13 L37 33 Q42 36 42 42 Q41 50 32 50 Q23 50 22 42 Q22 36 27 33 Z" />
      <Path d="M32 22 L32 38" />
      <Circle cx={32} cy={42} r={2} />
      <Path d="M44 14 L50 14 M44 22 L49 22" strokeWidth={2.4} />
      <Path d="M4 54 Q8 49 12 54 Q16 59 20 54 M44 54 Q48 49 52 54 Q56 59 60 54" />
    </PartSvg>
  );
}

export function BrakeFluidIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Path d="M12 24 L52 23 L52 49 Q52 55 46 55 L18 55 Q12 55 12 49 Z" />
      <Path d="M23 23 L23 12 L41 12 L41 23" />
      <Path d="M29 12 L29 17 M35 12 L35 17" strokeWidth={2.4} />
      <Path d="M32 30 Q39 38 39 42 Q38 48 32 48 Q26 48 25 42 Q25 38 32 30 Z" />
    </PartSvg>
  );
}

export function LightBulbIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Path d="M24 43 Q24 37 19 32 Q14 27 14 21 Q16 7 32 7 Q48 7 50 21 Q50 27 45 32 Q40 37 40 43 Z" />
      <Path d="M26 25 L30 31 L34 25 L38 31" strokeWidth={2.4} />
      <Path d="M25 50 L39 49 M28 57 L36 56" />
    </PartSvg>
  );
}

export function WiperBladesIcon(props: IconProps) {
  return (
    <PartSvg {...props}>
      <Path d="M5 48 Q7 25 14 16 Q32 9 50 16 Q57 25 59 48 Q32 42 5 48 Z" />
      <Path d="M17 37 L41 20" />
      <Path d="M29 29 L38 53" />
      <Circle cx={39} cy={55} r={2.4} />
    </PartSvg>
  );
}
