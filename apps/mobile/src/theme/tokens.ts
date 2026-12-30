import { type Status } from "@carly/domain";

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
  } satisfies Record<Status, { text: string; background: string }>,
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
