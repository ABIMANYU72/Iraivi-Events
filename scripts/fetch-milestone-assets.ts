/**
 * Downloads the Zone 2 images and ornaments from the live site into public/, reads each image's
 * size with sharp, and writes src/content/milestone/image-manifest.json.
 * A failed download logs a warning and the run continues; components fall back to an ornamental
 * block for anything missing from the manifest.
 *
 * Usage: npm run assets:fetch-milestone
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { addBlurPlaceholders } from "./add-blur-placeholders.mjs";

const REMOTE_BASE = "https://iraivievents.in/assets/";
const ROOT = process.cwd();
const IMAGE_DIR = "public/images/milestone";
const SVG_DIR = "public/svg/milestone";
const MANIFEST_PATH = "src/content/milestone/image-manifest.json";

type Asset = { remote: string; local: string; kind: "image" | "svg" };

const pad = (n: number) => String(n).padStart(2, "0");

function buildAssetList(): Asset[] {
  const assets: Asset[] = [
    { remote: "images/cover/cp1.webp", local: "cover.webp", kind: "image" },
    { remote: "images/trusted/trust.webp", local: "trust.webp", kind: "image" },
    { remote: "images/about/about.webp", local: "about.webp", kind: "image" },
    { remote: "images/contact/contact.webp", local: "contact.webp", kind: "image" },
    { remote: "svg/how-it-works-ornament.svg", local: "ornament.svg", kind: "svg" },
    { remote: "svg/beige-color.svg", local: "wave-beige.svg", kind: "svg" },
  ];
  for (let i = 1; i <= 3; i += 1) {
    assets.push({
      remote: `images/how-it-works/step${i}.webp`,
      local: `step${i}.webp`,
      kind: "image",
    });
  }
  for (let i = 1; i <= 5; i += 1) {
    assets.push({ remote: `images/gallery/gal${i}.webp`, local: `gal${i}.webp`, kind: "image" });
  }
  for (let i = 1; i <= 4; i += 1) {
    assets.push({
      remote: `images/testimonial/test${i}.webp`,
      local: `test${i}.webp`,
      kind: "image",
    });
  }
  for (let i = 1; i <= 19; i += 1) {
    assets.push({
      remote: `images/gallery/more-photos/basic/${pad(i)}.webp`,
      local: `gallery/basic/${pad(i)}.webp`,
      kind: "image",
    });
  }
  for (let i = 1; i <= 25; i += 1) {
    assets.push({
      remote: `images/gallery/more-photos/premium/${pad(i)}.webp`,
      local: `gallery/premium/${pad(i)}.webp`,
      kind: "image",
    });
  }
  return assets;
}

type ManifestEntry = { src: string; width: number; height: number };

async function download(url: string): Promise<Buffer | null> {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!response.ok) {
      process.stderr.write(`WARN ${response.status} ${url}\n`);
      return null;
    }
    return Buffer.from(await response.arrayBuffer());
  } catch (error) {
    process.stderr.write(`WARN failed ${url}: ${(error as Error).message}\n`);
    return null;
  }
}

async function main() {
  const manifest: Record<string, ManifestEntry> = {};
  const missing: string[] = [];

  for (const asset of buildAssetList()) {
    const dir = asset.kind === "svg" ? SVG_DIR : IMAGE_DIR;
    const target = path.join(ROOT, dir, asset.local);
    const body = await download(REMOTE_BASE + asset.remote);
    if (!body) {
      missing.push(asset.local);
      continue;
    }
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, body);
    try {
      const meta = await sharp(body).metadata();
      if (meta.width && meta.height) {
        manifest[asset.local] = {
          src: `/${dir.replace(/^public\//, "")}/${asset.local}`,
          width: meta.width,
          height: meta.height,
        };
      }
    } catch (error) {
      process.stderr.write(
        `WARN could not read size of ${asset.local}: ${(error as Error).message}\n`,
      );
      missing.push(asset.local);
    }
  }

  // Keep entries from an earlier run for files that failed this time but still exist on disk
  try {
    const previous = JSON.parse(await readFile(path.join(ROOT, MANIFEST_PATH), "utf8")) as Record<
      string,
      ManifestEntry
    >;
    for (const name of missing) {
      if (previous[name]) manifest[name] = previous[name];
    }
  } catch {
    // no earlier manifest
  }

  const sorted = Object.fromEntries(
    Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)),
  );
  await mkdir(path.dirname(path.join(ROOT, MANIFEST_PATH)), { recursive: true });
  await writeFile(path.join(ROOT, MANIFEST_PATH), `${JSON.stringify(sorted, null, 2)}\n`);
  process.stdout.write(
    `Wrote ${Object.keys(sorted).length} entries to ${MANIFEST_PATH}. Missing: ${missing.length ? missing.join(", ") : "none"}\n`,
  );
  await addBlurPlaceholders();
}

main().catch((error: unknown) => {
  process.stderr.write(`Asset fetch failed: ${String(error)}
`);
  process.exitCode = 1;
});
