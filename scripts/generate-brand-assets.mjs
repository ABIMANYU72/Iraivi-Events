// Generates public/og-default.png (1200x630) and src/app/icon.png from the colour tokens
// in src/styles/tokens.css, so hex values are not duplicated anywhere else.
import { readFileSync } from "node:fs";
import sharp from "sharp";

const css = readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");
const token = (name) => {
  const match = css.match(new RegExp(`--color-${name}: *(#[0-9a-fA-F]{6})`));
  if (!match) throw new Error(`Token --color-${name} not found in tokens.css`);
  return match[1];
};

const primary = token("primary");
const accent = token("accent");
const onPrimary = token("on-primary");

const lotus = (stroke, scale, x, y) => `
  <g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M24 8c5 5 5 17 0 24-5-7-5-19 0-24Z"/>
    <path d="M24 32c-2-9-9-14-17-14 0 9 7 16 17 14Z"/>
    <path d="M24 32c2-9 9-14 17-14 0 9-7 16-17 14Z"/>
    <path d="M6 36c6 6 12 8 18 8s12-2 18-8"/>
  </g>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${primary}"/>
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="${accent}" stroke-width="4"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.6"/>
  ${lotus(accent, 4, 504, 130)}
  <text x="600" y="400" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="96" fill="${onPrimary}">Iraivi Events</text>
  <text x="600" y="465" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${onPrimary}" opacity="0.9">Mayiladuthurai and Thirukkadaiyur, Tamil Nadu</text>
</svg>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${primary}"/>
  ${lotus(accent, 1.15, 4.4, 4)}
</svg>`;

await sharp(Buffer.from(og))
  .png()
  .toFile(
    new URL("../public/og-default.png", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"),
  );
await sharp(Buffer.from(icon))
  .png()
  .toFile(new URL("../src/app/icon.png", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
process.stdout.write("Brand assets generated.\n");
