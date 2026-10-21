/**
 * Design tokens. The same values live in src/styles/tokens.css as CSS variables;
 * components must use the CSS variables, never the hex values.
 */
export const colors = {
  primary: "#7A1F2B",
  primaryDark: "#561520",
  accent: "#C9962B",
  accentText: "#8A5F10",
  background: "#FFF9EE",
  surface: "#F5E9D3",
  text: "#2B2220",
  textMuted: "#6B5B54",
  success: "#2F6B3F",
  error: "#B3261E",
  whatsapp: "#25D366",
  border: "#E3D3B5",
  onPrimary: "#FFF9EE",
  /** The three golds of the "Back to Iraivi Events" button gradient */
  goldLight: "#E8C66A",
  gold: "#C9962B",
  goldDeep: "#A8761A",
  /** Falls back to primary (maroon) outside Zone 3 */
  secondary: "#7A1F2B",
  onSecondary: "#FFF9EE",
} as const;

/** Zone 3 overrides; everything else matches the default set. */
export const weddingsZoneOverrides = {
  accent: "#B76E79",
  accentText: "#8A4650",
  secondary: "#14575C",
} as const;

export const fonts = {
  heading: { family: "Playfair Display", weights: [600, 700] },
  body: { family: "Inter", weights: [400, 500, 600] },
  tamilHeading: { family: "Noto Serif Tamil" },
  tamilBody: { family: "Noto Sans Tamil" },
} as const;

/** Radii and shadows. The same values live in src/styles/tokens.css. */
export const radii = {
  base: "0.75rem",
  sm: "0.5rem",
  lg: "1.25rem",
  xl: "1.75rem",
  pill: "999px",
} as const;

export const shadows = {
  card: "0 1px 2px rgb(43 34 32 / 8%), 0 6px 18px rgb(43 34 32 / 6%)",
  soft: "0 1px 2px rgb(43 34 32 / 6%), 0 4px 12px rgb(43 34 32 / 5%)",
  lift: "0 2px 4px rgb(43 34 32 / 8%), 0 14px 30px rgb(43 34 32 / 12%)",
} as const;

export type ColorToken = keyof typeof colors;
