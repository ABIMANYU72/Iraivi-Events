import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { colors, weddingsZoneOverrides } from "@/config/theme";

/** WCAG 2.x relative luminance and contrast ratio. */
function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4),
  ) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const defaultSet = { ...colors };
const weddingsSet = {
  ...colors,
  accent: weddingsZoneOverrides.accent,
  accentText: weddingsZoneOverrides.accentText,
  secondary: weddingsZoneOverrides.secondary,
};

const pairs: Array<[string, keyof typeof colors, keyof typeof colors]> = [
  ["text on background", "text", "background"],
  ["text-muted on background", "textMuted", "background"],
  ["text on surface", "text", "surface"],
  ["accent-text on background", "accentText", "background"],
  ["accent-text on surface", "accentText", "surface"],
  ["on-primary on primary", "onPrimary", "primary"],
  ["on-secondary on secondary", "onSecondary", "secondary"],
  ["primary on background", "primary", "background"],
];

describe.each([
  ["default", defaultSet],
  ["weddings", weddingsSet],
] as const)("WCAG AA contrast, %s token set", (_name, set) => {
  it.each(pairs)("%s is at least 4.5:1", (_label, fg, bg) => {
    expect(contrast(set[fg], set[bg])).toBeGreaterThanOrEqual(4.5);
  });
});

describe("weddings palette values", () => {
  it("matches the specified rose gold, dark rose and deep teal", () => {
    expect(weddingsZoneOverrides).toEqual({
      accent: "#B76E79",
      accentText: "#8A4650",
      secondary: "#14575C",
    });
  });

  it("has the expected approximate ratios", () => {
    expect(contrast(weddingsSet.accentText, weddingsSet.background)).toBeGreaterThan(6);
    expect(contrast(weddingsSet.secondary, weddingsSet.background)).toBeGreaterThan(7);
  });
});

describe("tokens.css", () => {
  const css = readFileSync(path.join(process.cwd(), "src/styles/tokens.css"), "utf8");

  it("defaults --color-secondary to maroon so Zones 1 and 2 still render", () => {
    const root = css.slice(0, css.indexOf('[data-zone="weddings"]'));
    expect(root).toMatch(/--color-secondary:\s*var\(--color-primary\)/);
    expect(root).toMatch(/--color-on-secondary:\s*#fff9ee/i);
  });

  it("overrides only accent, accent-text and secondary for weddings", () => {
    const block = css.slice(css.indexOf('[data-zone="weddings"]'));
    expect(block).toMatch(/--color-accent:\s*#b76e79/i);
    expect(block).toMatch(/--color-accent-text:\s*#8a4650/i);
    expect(block).toMatch(/--color-secondary:\s*#14575c/i);
    expect(block).not.toMatch(/--color-primary:/);
    expect(block).not.toMatch(/--color-background:/);
  });

  it("keeps the CSS values in step with theme.ts", () => {
    for (const [token, hex] of [
      ["color-primary", colors.primary],
      ["color-accent", colors.accent],
      ["color-background", colors.background],
      ["color-surface", colors.surface],
    ] as Array<[string, string]>) {
      expect(css.toLowerCase()).toContain(`--${token}: ${hex.toLowerCase()}`);
    }
  });
});
