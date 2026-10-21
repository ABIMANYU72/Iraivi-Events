// Generates every site icon from public/images/logos/iraivi-events-emblem.png:
//   src/app/favicon.ico      16, 32 and 48px in one file (from the small-size mark)
//   src/app/icon.png         512x512, circular emblem on transparent corners
//   src/app/apple-icon.png   180x180, ivory background with padding (iOS drops transparency)
//   public/icons/icon-192.png and icon-512.png for the web manifest
// Colours come from src/styles/tokens.css. Run with `npm run icons`.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

// npm runs scripts from the project root
const root = (path: string) => resolve(process.cwd(), path);

const css = readFileSync(root("src/styles/tokens.css"), "utf8");
const token = (name: string) => {
  const match = css.match(new RegExp(`--color-${name}: *(#[0-9a-fA-F]{6})`));
  if (!match) throw new Error(`Token --color-${name} not found in tokens.css`);
  return match[1] as string;
};
const ivory = token("background");

const EMBLEM = root("public/images/logos/iraivi-events-emblem.png");

/**
 * The small-size mark: the centre diya only, with no wordmark, because the lettering is unreadable
 * below about 48px. The square is in emblem pixels (the source is 1254x1254).
 */
export const DIYA_CROP = { left: 500, top: 235, width: 250, height: 250 };

/** Crops to a circle with transparent corners, then resizes. */
async function circle(input: Buffer | string, size: number, crop?: typeof DIYA_CROP) {
  let image = sharp(input);
  if (crop) image = image.extract(crop);
  const square = await image.resize(size, size, { fit: "cover" }).png().toBuffer();
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`,
  );
  return sharp(square)
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
}

/** An .ico that holds PNG images, which every current browser reads. */
function buildIco(images: { size: number; data: Buffer }[]) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((image) => image.data)]);
}

export async function build() {
  mkdirSync(root("public/icons"), { recursive: true });

  const full512 = await circle(EMBLEM, 512);
  writeFileSync(root("src/app/icon.png"), full512);
  writeFileSync(root("public/icons/icon-512.png"), full512);
  writeFileSync(root("public/icons/icon-192.png"), await circle(EMBLEM, 192));

  // 180px with 14px of ivory all round
  const apple = await sharp({
    create: { width: 180, height: 180, channels: 4, background: ivory },
  })
    .composite([{ input: await circle(EMBLEM, 152), left: 14, top: 14 }])
    .flatten({ background: ivory })
    .png()
    .toBuffer();
  writeFileSync(root("src/app/apple-icon.png"), apple);

  const sizes = [16, 32, 48];
  const small = await Promise.all(
    sizes.map(async (size) => ({ size, data: await circle(EMBLEM, size, DIYA_CROP) })),
  );
  writeFileSync(root("src/app/favicon.ico"), buildIco(small));
  process.stdout.write("Icons generated.\n");
}

if (require.main === module) {
  build().catch((error: unknown) => {
    process.stderr.write(`${String(error)}
`);
    process.exitCode = 1;
  });
}

export { circle, EMBLEM };
