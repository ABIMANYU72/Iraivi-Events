// Adds a tiny blurred preview ("blur") to every raster image in the Zone 2 image manifest, so
// next/image can show a soft placeholder while the real photo loads.
// Usage: npm run assets:blur   (also runs at the end of npm run assets:fetch-milestone)
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const MANIFEST_PATH = "src/content/milestone/image-manifest.json";

export async function addBlurPlaceholders() {
  const file = path.join(ROOT, MANIFEST_PATH);
  const manifest = JSON.parse(await readFile(file, "utf8"));
  let added = 0;
  for (const entry of Object.values(manifest)) {
    const source = path.join(ROOT, "public", entry.src);
    try {
      const buffer = await sharp(source).resize({ width: 10 }).webp({ quality: 35 }).toBuffer();
      entry.blur = `data:image/webp;base64,${buffer.toString("base64")}`;
      added += 1;
    } catch {
      delete entry.blur;
    }
  }
  await writeFile(file, `${JSON.stringify(manifest, null, 2)}\n`);
  process.stdout.write(`Added blur placeholders to ${added} images in ${MANIFEST_PATH}\n`);
}

// Run directly (not when imported by the fetch script)
if (
  import.meta.url === new URL(process.argv[1] ?? "", "file://").href ||
  process.argv[1]?.endsWith("add-blur-placeholders.mjs")
) {
  addBlurPlaceholders().catch((error) => {
    process.stderr.write(`Blur placeholders failed: ${String(error)}\n`);
    process.exitCode = 1;
  });
}
