import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Placeholder pictures for the dev fixtures (src/content/_dev-fixtures). They are drawn with the
 * colour tokens and labelled "DEV FIXTURE". The route answers 404 unless the site runs in
 * development with SHOW_DEV_FIXTURES=true, so it is never part of a production site.
 *
 * File names look like "photo-3-1200x800.svg": a label, an index and the size.
 */
export const dynamic = "force-dynamic";

function token(css: string, name: string, fallbackName: string): string {
  const match = css.match(new RegExp(`--color-${name}: *(#[0-9a-fA-F]{6})`));
  if (!match?.[1]) throw new Error(`Token --color-${fallbackName} not found`);
  return match[1];
}

export async function GET(_request: Request, context: { params: Promise<{ name: string }> }) {
  if (process.env.NODE_ENV === "production" || process.env.SHOW_DEV_FIXTURES !== "true") {
    return new Response("Not found", { status: 404 });
  }
  const { name } = await context.params;
  const match = name.match(/^([a-z]+)-(\d+)-(\d{2,4})x(\d{2,4})\.svg$/);
  if (!match) return new Response("Not found", { status: 404 });
  const [, label, index, w, h] = match;
  const width = Number(w);
  const height = Number(h);
  const css = readFileSync(join(process.cwd(), "src/styles/tokens.css"), "utf8");
  const surface = token(css, "surface", "surface");
  const primary = token(css, "primary", "primary");
  const accent = token(css, "accent", "accent");
  const ink = token(css, "primary-dark", "primary-dark");
  const shift = (Number(index) * 37) % 100;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${surface}"/><stop offset="1" stop-color="${accent}" stop-opacity="0.${(shift % 5) + 3}"/>` +
    `</linearGradient></defs>` +
    `<rect width="${width}" height="${height}" fill="url(#g)"/>` +
    `<rect x="8" y="8" width="${width - 16}" height="${height - 16}" fill="none" stroke="${primary}" stroke-width="3" stroke-dasharray="14 10"/>` +
    `<text x="50%" y="46%" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(Math.min(width, height) / 9)}" font-weight="700" fill="${ink}">DEV FIXTURE</text>` +
    `<text x="50%" y="58%" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(Math.min(width, height) / 14)}" fill="${primary}">${label} ${index} · ${width}x${height}</text>` +
    `</svg>`;
  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "no-store" },
  });
}
