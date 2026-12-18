/**
 * Design tokens for the Pharmaselect demo.
 * Hex values are the source of truth. globals.css and the style guide
 * must use these same values. `scripts/check-tokens.mjs` enforces that.
 */
export const palette = {
  navy: "#15364A",
  teal: "#087F8C",
  aqua: "#7FD6DC",
  mint: "#E3F2F2",
  cloud: "#F5F8FA",
  line: "#DCE5EA",
  amber: "#E58A00",
  white: "#FFFFFF",
  safety: "#FFF6E8",
  /** Secondary text. Darkened navy so it stays readable on cloud, mint, and white. */
  inkSoft: "#2F5164",
} as const;

export const typeScale = {
  /** Desktop h1. The CSS clamp reaches this size from 1280px up. */
  headlinePx: 56,
  headlineLineHeight: 1.08,
  headlineWeight: 700,
  bodyPx: 18,
  bodyLineHeight: 1.65,
  smallPx: 14,
  smallLineHeight: 1.5,
} as const;

export const radii = {
  /** Within the 20–28px range from the visual brief. */
  cardPx: 24,
  pillPx: 999,
} as const;

export type PaletteName = keyof typeof palette;
