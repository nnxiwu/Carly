import {
  BatteryIcon,
  BrakeFluidIcon,
  BrakePadsIcon,
  CoolantIcon,
  FuelIcon,
  LightBulbIcon,
  OilIcon,
  TyreIcon,
  WiperBladesIcon,
  WrenchIcon,
} from "./part-icons";

const maintenanceItemIcons: Partial<Record<string, typeof WrenchIcon>> = {
  "Brake pads": BrakePadsIcon,
  "Tyre pressure check": TyreIcon,
  "Tyre rotation": TyreIcon,
  "Tyres replaced": TyreIcon,
  "Engine oil and filter": OilIcon,
  Battery: BatteryIcon,
  Fuel: FuelIcon,
  Coolant: CoolantIcon,
  "Brake fluid": BrakeFluidIcon,
  "Light bulbs": LightBulbIcon,
  "Wiper blades": WiperBladesIcon,
};

type MaintenanceItemIconProps = {
  name: string;
  color: string;
  width: number;
};

export function MaintenanceItemIcon({
  name,
  color,
  width,
}: MaintenanceItemIconProps) {
  const Icon = maintenanceItemIcons[name] ?? WrenchIcon;
  return <Icon color={color} width={width} />;
}
