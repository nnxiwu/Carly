import { type MaintenanceItemStatus } from "@carly/domain";

export const colors = {
  background: "#FBF7F1",
  surface: "#FFFDF9", // cards, sheets, fields

  text: "#3B2622",
  textMuted: "#6B544D",

  brand: "#4E302C", // buttons, filled cards
  brandText: "#4E302C", // links, drawings
  onBrand: "#FFF8EC", // text on brand
  onBrandMuted: "#FBE3D3",

  fieldBorder: "#8A746A",
  divider: "#EADFD3",
  error: "#A3282B",

  status: {
    overdue: { text: "#8F2C20", background: "#FBDDD3" },
    "due-soon": { text: "#744600", background: "#FCE8BD" },
    ok: { text: "#275E49", background: "#DDEBDD" },
    unknown: { text: "#5A4A44", background: "#EBE1D8" },
  } satisfies Record<
    MaintenanceItemStatus,
    { text: string; background: string }
  >,

  drawing: {
    outline: "#4E302C",
    car: "#4F9179",
    carDetail: "#35705B",
    window: "#CFE8F1",
    headlight: "#FFE7A8",
    indicator: "#FFA95E",
    tailLight: "#E8705F",
    tyre: "#9C9B9A",
    hubcap: "#E6E4E1",
    metal: "#8F8E8D",
    road: "#F1E6DA",
    roadMarking: "#7E4F4A",
    engineBay: "#263F37",
    engine: "#CFCDCA",
    engineCap: "#FFD766",
    dust: "#EADFD3",
    dustOutline: "#9C897C",
    bird: "#CDB09A",
    birdWing: "#B08F79",
    birdBeak: "#FFA95E",
    perchedBird: "#B9A79A",
    perchedBirdBeak: "#D98B4A",
    windowShine: "#FFFDF9",
    sparkle: "#FFD766",
    mud: "#A9825F",
    grass: "#86A75B",
    orangeLeaf: "#D98B4A",
    yellowLeaf: "#E8B04A",
    towTruck: "#FFD766",
    towTruckLight: "#F08B75",
  },
} as const;

export const radius = {
  9: 9, // badges
  14: 14, // buttons, fields
  18: 18, // cards
  26: 26, // sheets
} as const;

export const spacing = {
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  24: 24,
  32: 32,
} as const;

export const typography = {
  headline: {
    fontFamily: "Figtree_700Bold",
    fontSize: 26,
    lineHeight: 32,
  },
  note: {
    fontFamily: "Figtree_400Regular",
    fontSize: 17,
    lineHeight: 24,
  },
  title: {
    fontFamily: "Figtree_700Bold",
    fontSize: 16,
    lineHeight: 24,
  },
  body: {
    fontFamily: "Figtree_400Regular",
    fontSize: 16,
    lineHeight: 24,
  },
  label: {
    fontFamily: "Figtree_700Bold",
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: "Figtree_400Regular",
    fontSize: 13,
    lineHeight: 18,
  },
} as const;
