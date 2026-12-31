import { BackWheel } from "@/components/drawings/car/back-wheel";
import { CarBody } from "@/components/drawings/car/car-body";
import { CarPart } from "@/components/drawings/car/car-part";
import { FrontWheel } from "@/components/drawings/car/front-wheel";
import { RoofRack } from "@/components/drawings/car/roof-rack";

type LogoCarProps = { width: number };

export function LogoCar({ width }: LogoCarProps) {
  return (
    <CarPart width={width}>
      <RoofRack />
      <CarBody />
      <FrontWheel />
      <BackWheel />
    </CarPart>
  );
}
