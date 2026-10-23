// Generates every site icon from the WHOLE emblem, public/images/logos/iraivi-events-emblem.png:
// the complete gold ring with the diya and the "Iraivi Events" lettering, never cropped or zoomed.
//   src/app/favicon.ico      16, 32 and 48px in one file
//   src/app/icon.png         512x512, circular emblem on transparent corners
//   src/app/apple-icon.png   180x180, ivory background with padding (iOS drops transparency)
//   public/icons/icon-192.png and icon-512.png for the web manifest
// The cream margin round the ring is trimmed, so the ring fills the square with only 4% of
// transparent padding on each side. Resizing uses lanczos3; the 16 and 32px sizes get a light
// sharpen and a small contrast boost so the maroon lettering and the gold ring stay distinct.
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
/** The cream of the emblem's own margin, which is trimmed away */
const MARGIN = { r: 252, g: 251, b: 233 };
/** Transparent padding on each side, as a share of the icon's size */
const PADDING = 0.04;

/** The emblem trimmed to the ring's bounding square, as a PNG buffer. */
async function trimmedEmblem(): Promise<Buffer> {
  const { data, info } = await sharp(EMBLEM)
    .trim({ background: MARGIN, threshold: 18 })
    .toBuffer({ resolveWithObject: true });
  const side = Math.min(info.width, info.height);
  return sharp(data)
    .extract({
      left: Math.floor((info.width - side) / 2),
      top: Math.floor((info.height - side) / 2),
      width: side,
      height: side,
    })
    .png()
    .toBuffer();
}

type EmblemOptions = {
  /** Light sharpen and a small contrast boost, for 32px and below */
  small?: boolean;
  /** Fraction of the size left transparent on each side (default 4%) */
  padding?: number;
};

/**
 * The whole emblem as a circle with transparent corners, `size` pixels square, with the ring
 * filling the square except for the padding.
 */
async function emblem(size: number, { small = false, padding = PADDING }: EmblemOptions = {}) {
  const inner = Math.round(size * (1 - 2 * padding));
  const edge = Math.floor((size - inner) / 2);
  let image = sharp(await trimmedEmblem()).resize(inner, inner, {
    fit: "cover",
    kernel: sharp.kernel.lanczos3,
  });
  if (small) {
    image = image.sharpen({ sigma: 0.7, m1: 0.8, m2: 1.6 }).linear(1.12, -14);
  }
  // A hair inside the ring, so no cream shows round its outer edge on a dark tab
  const mask = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${inner}" height="${inner}"><circle cx="${inner / 2}" cy="${inner / 2}" r="${(inner / 2) * 0.985}"/></svg>`,
  );
  const round = await image
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  return sharp({
    create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: round, left: edge, top: edge }])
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

  const full512 = await emblem(512);
  writeFileSync(root("src/app/icon.png"), full512);
  writeFileSync(root("public/icons/icon-512.png"), full512);
  writeFileSync(root("public/icons/icon-192.png"), await emblem(192));

  // 180px on solid ivory with a little padding (the ring is 152px, 14px of ivory all round)
  const apple = await sharp({
    create: { width: 180, height: 180, channels: 4, background: ivory },
  })
    .composite([{ input: await emblem(152, { padding: 0 }), left: 14, top: 14 }])
    .flatten({ background: ivory })
    .png()
    .toBuffer();
  writeFileSync(root("src/app/apple-icon.png"), apple);

  const sizes = [16, 32, 48];
  const images = await Promise.all(
    sizes.map(async (size) => ({ size, data: await emblem(size, { small: size <= 32 }) })),
  );
  writeFileSync(root("src/app/favicon.ico"), buildIco(images));
  process.stdout.write("Icons generated.\n");
}

if (require.main === module) {
  build().catch((error: unknown) => {
    process.stderr.write(`${String(error)}\n`);
    process.exitCode = 1;
  });
}

export { emblem, EMBLEM };
