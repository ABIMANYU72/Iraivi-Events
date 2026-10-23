import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** Reads a hex colour from the design tokens so the values are not repeated here. */
function token(name: string): string {
  const css = readFileSync(join(process.cwd(), "src/styles/tokens.css"), "utf8");
  const match = css.match(new RegExp(`--color-${name}: *(#[0-9a-fA-F]{6})`));
  if (!match?.[1]) throw new Error(`Token --color-${name} not found in tokens.css`);
  return match[1];
}

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Iraivi Events",
    short_name: "Iraivi",
    start_url: "/",
    display: "standalone",
    theme_color: token("primary"),
    background_color: token("background"),
    icons: [
      { src: "/icons/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
  };
}
