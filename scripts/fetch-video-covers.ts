/**
 * Caches the YouTube thumbnail of every video used in the content, once, so no visitor's browser
 * ever asks YouTube for an image. For each YouTube ID it downloads the thumbnail from i.ytimg.com
 * (maxresdefault, or hqdefault when that is missing or narrower than 640px), converts it to WebP
 * 1280px wide and saves it as public/images/video-covers/_youtube/<id>.webp. Files that already
 * exist are skipped. A failed download is a warning, not an error. Then it refreshes the media
 * manifest so the covers are picked up.
 *
 * Usage: npm run media:covers   (by hand; it refuses to run in a production build)
 */
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { GalleryServiceInput, TestimonialInput } from "../src/lib/media/schemas";
import { parseYoutube } from "../src/lib/youtube";
import {
  GALLERY_DIR,
  TESTIMONIALS_DIR,
  contentFiles,
  loadDefaults,
  run as buildManifest,
  serviceFiles,
} from "./build-media-manifest";

export const COVER_DIR = "public/images/video-covers/_youtube";
const MIN_WIDTH = 640;
const OUTPUT_WIDTH = 1280;

export type FetchLike = (url: string) => Promise<{
  ok: boolean;
  status: number;
  arrayBuffer: () => Promise<ArrayBuffer>;
}>;

async function download(url: string, fetchImpl: FetchLike): Promise<Buffer | null> {
  try {
    const response = await fetchImpl(url);
    if (!response.ok) return null;
    return Buffer.from(await response.arrayBuffer());
  } catch {
    return null;
  }
}

async function widthOf(buffer: Buffer): Promise<number> {
  try {
    return (await sharp(buffer).metadata()).width ?? 0;
  } catch {
    return 0;
  }
}

/** maxresdefault when it exists and is at least 640px wide, else hqdefault, else null. */
export async function fetchThumbnail(id: string, fetchImpl: FetchLike): Promise<Buffer | null> {
  const base = `https://i.ytimg.com/vi/${id}`;
  const large = await download(`${base}/maxresdefault.jpg`, fetchImpl);
  if (large && (await widthOf(large)) >= MIN_WIDTH) return large;
  const standard = await download(`${base}/hqdefault.jpg`, fetchImpl);
  return standard && (await widthOf(standard)) > 0 ? standard : null;
}

/** WebP, 1280px wide (never enlarged). */
export async function toCoverWebp(source: Buffer): Promise<Buffer> {
  return sharp(source)
    .resize({ width: OUTPUT_WIDTH, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();
}

/** Every YouTube ID in the content, once each. */
export function collectYoutubeIds(
  services: GalleryServiceInput[],
  testimonials: TestimonialInput[],
): string[] {
  const ids = new Set<string>();
  const add = (value: string | undefined) => {
    const id = value ? parseYoutube(value)?.id : undefined;
    if (id) ids.add(id);
  };
  for (const service of services) {
    for (const item of service.items ?? []) if (item.type === "video") add(item.youtube);
  }
  for (const item of testimonials) add(item.video?.youtube);
  return Array.from(ids).sort();
}

export type CoverResult = { saved: string[]; skipped: string[]; failed: string[] };

export async function fetchCovers({
  root,
  ids,
  fetchImpl,
  log = () => undefined,
}: {
  root: string;
  ids: string[];
  fetchImpl: FetchLike;
  log?: (message: string) => void;
}): Promise<CoverResult> {
  const result: CoverResult = { saved: [], skipped: [], failed: [] };
  const dir = path.join(root, COVER_DIR);
  await mkdir(dir, { recursive: true });
  for (const id of ids) {
    const target = path.join(dir, `${id}.webp`);
    if (existsSync(target)) {
      result.skipped.push(id);
      continue;
    }
    const thumbnail = await fetchThumbnail(id, fetchImpl);
    if (!thumbnail) {
      result.failed.push(id);
      log(
        `WARN could not download a thumbnail for ${id}; the player will use the ornamental panel`,
      );
      continue;
    }
    await writeFile(target, await toCoverWebp(thumbnail));
    result.saved.push(id);
    log(`Saved ${COVER_DIR}/${id}.webp`);
  }
  return result;
}

async function main(): Promise<number> {
  if (process.env.NODE_ENV === "production") {
    process.stderr.write("media:covers is run by hand and never in a production build.\n");
    return 1;
  }
  const root = process.cwd();
  const serviceFileList = await serviceFiles(root);
  const testimonialFiles = await contentFiles(path.join(root, TESTIMONIALS_DIR));
  const ids = collectYoutubeIds(
    loadDefaults<GalleryServiceInput>(root, GALLERY_DIR, serviceFileList),
    loadDefaults<TestimonialInput>(root, TESTIMONIALS_DIR, testimonialFiles),
  );
  if (ids.length === 0) {
    process.stdout.write("No YouTube videos in the content yet; nothing to cache.\n");
    return 0;
  }
  const result = await fetchCovers({
    root,
    ids,
    fetchImpl: (url) => fetch(url, { signal: AbortSignal.timeout(30_000) }),
    log: (message) => process.stderr.write(`${message}\n`),
  });
  process.stdout.write(
    `Covers: ${result.saved.length} saved, ${result.skipped.length} already cached, ${result.failed.length} failed.\n`,
  );
  await buildManifest(root);
  return 0;
}

if (require.main === module) {
  main().then(
    (code) => {
      process.exitCode = code;
    },
    (error: unknown) => {
      process.stderr.write(`Cover fetch failed: ${String(error)}\n`);
      process.exitCode = 1;
    },
  );
}
