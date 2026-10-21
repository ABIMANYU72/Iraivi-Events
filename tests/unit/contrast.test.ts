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
  ["on-primary on primary-dark", "onPrimary", "primaryDark"],
  // Golden "Back to Iraivi Events" button: deep maroon on the light and mid gold stops
  ["primary-dark on gold-light", "primaryDark", "goldLight"],
  ["primary-dark on gold", "primaryDark", "gold"],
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

describe("golden Back button", () => {
  /** Colour `t` (0 to 1) of the way from one hex colour to another, mixed in sRGB like CSS. */
  function mix(from: string, to: string, t: number): string {
    const channel = (i: number) =>
      Math.round(
        parseInt(from.slice(i, i + 2), 16) * (1 - t) + parseInt(to.slice(i, i + 2), 16) * t,
      )
        .toString(16)
        .padStart(2, "0");
    return `#${channel(1)}${channel(3)}${channel(5)}`;
  }

  const css = readFileSync(
    path.join(process.cwd(), "src/components/ui/GoldButton.module.css"),
    "utf8",
  );

  it("defines the three golds in tokens.css and theme.ts with the same values", () => {
    const tokens = readFileSync(path.join(process.cwd(), "src/styles/tokens.css"), "utf8");
    expect(tokens).toMatch(/--color-gold-light:\s*#e8c66a/i);
    expect(tokens).toMatch(/--color-gold:\s*#c9962b/i);
    expect(tokens).toMatch(/--color-gold-deep:\s*#a8761a/i);
    expect(colors.goldLight).toBe("#E8C66A");
    expect(colors.gold).toBe("#C9962B");
    expect(colors.goldDeep).toBe("#A8761A");
  });

  it("builds its gradient from the tokens, with the deep stop at the bottom edge", () => {
    expect(css).toMatch(/var\(--color-gold-light\) 0%/);
    expect(css).toMatch(/var\(--color-gold\) 60%/);
    expect(css).toMatch(/var\(--color-gold-deep\) 100%/);
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });

  it("keeps the label at 4.5:1 or better across the band the text sits in", () => {
    // The label spans roughly 30% to 70% of the height. The gradient reaches gold-deep only at
    // 100%, so at 70% it is a quarter of the way from gold (60%) to gold-deep.
    const atBottomOfText = mix(colors.gold, colors.goldDeep, (70 - 60) / 40);
    expect(contrast(colors.primaryDark, colors.goldLight)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.primaryDark, colors.gold)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.primaryDark, atBottomOfText)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("shared CTA banner", () => {
  it("keeps ivory text on the maroon box and maroon text on the button at 4.5:1", () => {
    expect(contrast(colors.onPrimary, colors.primary)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.onPrimary, colors.primaryDark)).toBeGreaterThanOrEqual(4.5);
    // Resting button: maroon on ivory. Hover and focus: dark maroon on the gold gradient.
    expect(contrast(colors.primary, colors.onPrimary)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.primaryDark, colors.goldLight)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(colors.primaryDark, colors.gold)).toBeGreaterThanOrEqual(4.5);
  });
});
