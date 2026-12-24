import { type Status } from "@carly/domain";

export const colors = {
  background: "#F9ECD9",
  surface: "#FDF6EA", // cards, sheets, fields

  text: "#221C1A",
  textMuted: "#5F5650",

  brand: "#AD403F", // buttons, filled cards
  brandText: "#AD403F", // links, headlines, drawings
  onBrand: "#F9ECD9", // text on brand
  onBrandMuted: "#FBE3D3",

  fieldBorder: "#7D726A",
  divider: "#E8D6BC",
  error: "#8E2F2B",

  status: {
    overdue: { text: "#8E2F2B", background: "#FBE0D2" },
    "due-soon": { text: "#7F4C00", background: "#F5E6C4" },
    ok: { text: "#1B6E3E", background: "#DDEBDC" },
    unknown: { text: "#5A5550", background: "#E9E3D9" },
  } satisfies Record<Status, { text: string; background: string }>,
} as const;

export const radius = {
  8: 8, // badges
  10: 10, // fields
  12: 12, // buttons
  14: 14, // cards
} as const;

export const spacing = {
  4: 4,
  8: 8,
  12: 12,
  16: 16,
  24: 24,
  32: 32,
} as const;

// scale: 16 base, each step about 1.125 times the last
export const typography = {
  // one per screen
  headline: {
    fontFamily: "Mansalva_400Regular",
    fontSize: 32,
    lineHeight: 40,
  },
  // short tags, timeline labels
  note: {
    fontFamily: "Mansalva_400Regular",
    fontSize: 20,
    lineHeight: 28,
  },
  // maintenance item names, buttons
  title: {
    fontFamily: "AveriaSansLibre_700Bold",
    fontSize: 16,
    lineHeight: 24,
  },
  body: {
    fontFamily: "AveriaSansLibre_400Regular",
    fontSize: 16,
    lineHeight: 24,
  },
  // form labels, links, errors
  label: {
    fontFamily: "AveriaSansLibre_700Bold",
    fontSize: 14,
    lineHeight: 20,
  },
  // dates, hints
  caption: {
    fontFamily: "AveriaSansLibre_400Regular",
    fontSize: 13,
    lineHeight: 18,
  },
} as const;
