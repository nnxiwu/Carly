import { Path } from "react-native-svg";

import { CarPart } from "@/components/drawings/car/car-part";
import { RoughLines } from "@/components/drawings/rough-lines";
import { colors } from "@/theme/tokens";

type EngineBayProps = { width: number };

export function EngineBay({ width }: EngineBayProps) {
  return (
    <CarPart width={width}>
      <Path
        fill={colors.drawing.engineBay}
        d="M10.2 58.7L9.7 56.2L11.4 54.5L15.7 52.4L20.5 50.6L24.3 48.3L30.6 45L33.4 44.6L39.5 40.7L42 40.2L43.5 39.1L46.3 38.2L47.9 36.8L50.1 35.5L59 31.6L61.1 33.3L64 36.2L66.2 38L66.9 40.5L69 41.9L68.6 44.1L61.9 47.9L59.3 48.2L57.5 49.8L55.8 51L53.5 51.3L51 52.5L48.1 53.5L46.4 54.8L43.7 54.9L42.5 55.8L35.6 58.7L32.8 60.1L31.1 61.4L29.1 62.4L27 62.6L24.3 63.6L22.1 64.7L20.6 66.3L17.5 67.1L16 66.2L13.4 65.3L12.9 63.5L11 60.7L10.4 58.3Z"
      />
      <RoughLines
        color={colors.drawing.outline}
        strokeWidth={5.6}
        lines="M12 68L41.7 56.1L70 44"
        roughEdges="M13.3 71.4L15 70.7L18.1 68.7L19.8 68.1L21.7 68.1L23.2 66.8L25.1 66.8L26.6 65.7L28.4 65.4L31.6 63.6L33.4 63.3L36.7 61.8L38.4 61.4L39.7 59.7L41.6 59.7L43.3 58.8L45.1 58.4L46.5 57.1L50.1 56.5L51.4 54.9L53.4 54.9L54.7 53.5L56.7 53.5L59.8 51.6L61.6 51.2L64.8 49.6L67.8 47.4L69.5 46.7L71.2 46.8L69 41.7L64 43L60.7 44.6L58.9 44.9L57.2 45.6L55.9 47.2L54.3 48L50.6 48.5L49 49.2L47.5 50.3L45.8 50.8L44.1 51.6L42.7 52.9L40.8 52.9L39.1 53.5L35.9 55.1L34.1 55.5L32.6 56.4L29.1 57.4L25.8 59L20.7 60.6L19.1 61.4L17.3 61.8L15.6 62.6L14.3 64L10.9 65.4Z"
      />
    </CarPart>
  );
}
