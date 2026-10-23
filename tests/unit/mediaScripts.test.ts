// @vitest-environment node
import { randomBytes } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildManifest, indexSource, naturalSort } from "../../scripts/build-media-manifest";
import {
  collectYoutubeIds,
  fetchCovers,
  fetchThumbnail,
  toCoverWebp,
  type FetchLike,
} from "../../scripts/fetch-video-covers";
import type { GalleryServiceDef, GalleryServiceInput, MediaZone } from "@/lib/media/schemas";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "iraivi-media-"));
});
afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

async function picture(file: string, width: number, height: number, quality = 80) {
  await mkdir(path.dirname(file), { recursive: true });
  await sharp({
    create: { width, height, channels: 3, background: { r: 120, g: 30, b: 40 } },
  })
    .jpeg({ quality })
    .toFile(file);
}

const defs = (): Record<MediaZone, GalleryServiceDef[]> => ({
  milestone: [],
  weddings: [{ id: "catering", title: { en: "Catering" } }],
});

const service = (patch: Partial<GalleryServiceInput> = {}): GalleryServiceInput => ({
  zone: "weddings",
  service: "catering",
  items: [],
  consentGiven: true,
  isSample: false,
  ...patch,
});

const FOLDER = "public/images/gallery/weddings/catering";
const KEY = "weddings/catering";

describe("naturalSort()", () => {
  it("puts 2 before 10 and ignores case", () => {
    expect(["10.jpg", "2.jpg", "1.jpg", "B.jpg", "a.jpg"].sort(naturalSort)).toEqual([
      "1.jpg",
      "2.jpg",
      "10.jpg",
      "a.jpg",
      "B.jpg",
    ]);
  });
});

describe("buildManifest()", () => {
  const build = (services: GalleryServiceInput[] = [service()], serviceDefs = defs()) =>
    buildManifest({ root, services, serviceDefs });

  it("lists the photos of a service folder in natural order with size and a blur preview", async () => {
    const dir = path.join(root, FOLDER);
    await picture(path.join(dir, "10.jpg"), 800, 600);
    await picture(path.join(dir, "2.jpg"), 600, 900);
    await picture(path.join(dir, "1.jpg"), 400, 400);
    await writeFile(path.join(dir, "notes.txt"), "not an image");
    const { manifest } = await build();
    const photos = manifest.services[KEY]?.photos ?? [];
    expect(photos.map((p) => p.file)).toEqual(["1.jpg", "2.jpg", "10.jpg"]);
    expect(photos[1]).toMatchObject({
      src: "/images/gallery/weddings/catering/2.jpg",
      width: 600,
      height: 900,
    });
    expect(photos[0]?.blur).toMatch(/^data:image\/webp;base64,/);
  });

  it("merges captions.json into the photos", async () => {
    const dir = path.join(root, FOLDER);
    await picture(path.join(dir, "1.jpg"), 400, 300);
    await picture(path.join(dir, "2.jpg"), 400, 300);
    await writeFile(
      path.join(dir, "captions.json"),
      JSON.stringify({ "1.jpg": { caption: "Buffet counter", alt: "The buffet counter" } }),
    );
    const { manifest, warnings } = await build();
    const photos = manifest.services[KEY]?.photos ?? [];
    expect(photos[0]).toMatchObject({ caption: "Buffet counter", alt: "The buffet counter" });
    expect(photos[1]?.caption).toBeUndefined();
    // Only the photo with no caption is reported, with the fallback it will use
    expect(warnings.filter((w) => w.includes("no caption or alt"))).toHaveLength(1);
    expect(warnings.find((w) => w.includes("no caption or alt"))).toContain('using "Catering"');
  });

  it("does not warn about a photo the service file names with a caption", async () => {
    await picture(path.join(root, FOLDER, "1.jpg"), 400, 300);
    const { warnings } = await build([
      service({ items: [{ type: "photo", file: "1.jpg", caption: { en: "Caption" } }] }),
    ]);
    expect(warnings.filter((w) => w.includes("no caption"))).toEqual([]);
  });

  it("reads the pictures a service file points at by public path", async () => {
    await picture(path.join(root, "public/images/old/place/01.jpg"), 300, 200);
    const { manifest, warnings } = await build([
      service({
        items: [
          { type: "photo", src: "/images/old/place/01.jpg", caption: { en: "Old" } },
          { type: "photo", src: "/images/old/place/missing.jpg", caption: { en: "Gone" } },
        ],
      }),
    ]);
    expect(manifest.images["/images/old/place/01.jpg"]).toMatchObject({ width: 300, height: 200 });
    expect(manifest.images["/images/old/place/missing.jpg"]).toBeUndefined();
    expect(warnings.some((w) => w.includes("missing.jpg could not be read"))).toBe(true);
  });

  it("warns, but does not fail, for photos wider than 4000px", async () => {
    await picture(path.join(root, FOLDER, "wide.jpg"), 4200, 100, 20);
    const { manifest, warnings } = await build();
    expect(manifest.services[KEY]?.photos).toHaveLength(1);
    expect(warnings.some((w) => w.includes("4200px wide"))).toBe(true);
  });

  it("warns for photos over 4 MB", async () => {
    const dir = path.join(root, FOLDER);
    await mkdir(dir, { recursive: true });
    // Random noise does not compress, so a modest PNG passes 4 MB
    const noise = randomBytes(1500 * 1100 * 3);
    await sharp(noise, { raw: { width: 1500, height: 1100, channels: 3 } })
      .png({ compressionLevel: 1 })
      .toFile(path.join(dir, "big.png"));
    const { warnings } = await build();
    expect(warnings.some((w) => w.includes("over 4 MB"))).toBe(true);
  });

  it("collects video covers, cached YouTube covers and testimonial photos", async () => {
    await picture(path.join(root, "public/images/video-covers/weddings/clip.jpg"), 640, 360);
    await picture(path.join(root, "public/images/video-covers/_youtube/dQw4w9WgXcQ.jpg"), 640, 360);
    await picture(path.join(root, "public/images/testimonials/milestone/family.jpg"), 300, 300);
    const { manifest } = await build([], { milestone: [], weddings: [] });
    expect(Object.keys(manifest.videoCovers).sort()).toEqual([
      "_youtube/dQw4w9WgXcQ.jpg",
      "weddings/clip.jpg",
    ]);
    expect(manifest.testimonialPhotos["milestone/family.jpg"]?.width).toBe(300);
  });

  it("gives a listed service with no folder an empty photo list, and ignores unlisted folders", async () => {
    await picture(path.join(root, "public/images/gallery/weddings/not-listed/1.jpg"), 300, 200);
    const { manifest } = await build();
    expect(manifest.services[KEY]?.photos).toEqual([]);
    expect(Object.keys(manifest.services)).toEqual([KEY]);
  });
});

describe("indexSource()", () => {
  it("imports each content file in order", () => {
    const source = indexSource("services", ["milestone/a.ts", "weddings/b.ts"]);
    expect(source).toContain('import item0 from "./milestone/a";');
    expect(source).toContain('import item1 from "./weddings/b";');
    expect(source).toContain(
      "export const galleryServiceInputs: GalleryServiceInput[] = [item0, item1];",
    );
    expect(indexSource("testimonials", [])).toContain(
      "testimonialInputs: TestimonialInput[] = [];",
    );
  });
});

describe("fetch-video-covers", () => {
  const jpeg = async (width: number) =>
    sharp({
      create: { width, height: Math.round(width * 0.5625), channels: 3, background: "#7a1f2b" },
    })
      .jpeg()
      .toBuffer();

  const responder = (
    table: Record<string, Buffer | number>,
  ): FetchLike & ReturnType<typeof vi.fn> =>
    vi.fn(async (url: string) => {
      const hit = table[url];
      if (hit === undefined || typeof hit === "number") {
        return {
          ok: false,
          status: typeof hit === "number" ? hit : 404,
          arrayBuffer: async () => new ArrayBuffer(0),
        };
      }
      const copy = hit.buffer.slice(hit.byteOffset, hit.byteOffset + hit.byteLength) as ArrayBuffer;
      return { ok: true, status: 200, arrayBuffer: async () => copy };
    });

  it("collects every YouTube ID once, from gallery services and testimonials", () => {
    const ids = collectYoutubeIds(
      [
        service({
          items: [
            { type: "photo", file: "a.webp", caption: { en: "Not a video" } },
            { type: "video", id: "a", title: { en: "A" }, youtube: "https://youtu.be/dQw4w9WgXcQ" },
            { type: "video", id: "b", title: { en: "B" }, youtube: "aaaaaaaaaaa" },
          ],
        }),
      ],
      [
        {
          id: "t",
          zone: "milestone",
          name: { en: "N" },
          eventType: { en: "E" },
          quote: { en: "Q" },
          video: {
            id: "c",
            title: { en: "C" },
            youtube: "https://www.youtube.com/shorts/dQw4w9WgXcQ",
          },
          consentGiven: true,
          isSample: false,
        },
      ],
    );
    expect(ids).toEqual(["aaaaaaaaaaa", "dQw4w9WgXcQ"]);
  });

  it("uses maxresdefault when it is at least 640px wide", async () => {
    const fetchImpl = responder({
      "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg": await jpeg(1280),
    });
    const buffer = await fetchThumbnail("dQw4w9WgXcQ", fetchImpl);
    expect((await sharp(buffer!).metadata()).width).toBe(1280);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("falls back to hqdefault when maxresdefault is missing or too narrow", async () => {
    const missing = responder({
      "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg": await jpeg(480),
    });
    expect((await sharp((await fetchThumbnail("dQw4w9WgXcQ", missing))!).metadata()).width).toBe(
      480,
    );
    const narrow = responder({
      "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg": await jpeg(120),
      "https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg": await jpeg(480),
    });
    expect((await sharp((await fetchThumbnail("dQw4w9WgXcQ", narrow))!).metadata()).width).toBe(
      480,
    );
  });

  it("returns null when neither size can be downloaded", async () => {
    expect(await fetchThumbnail("dQw4w9WgXcQ", responder({}))).toBeNull();
  });

  it("converts to WebP at 1280px wide and never enlarges", async () => {
    const wide = await sharp(await toCoverWebp(await jpeg(1920))).metadata();
    expect(wide).toMatchObject({ format: "webp", width: 1280 });
    const small = await sharp(await toCoverWebp(await jpeg(480))).metadata();
    expect(small.width).toBe(480);
  });

  it("saves new covers, skips existing ones and warns (without throwing) on a failed download", async () => {
    const cached = path.join(root, "public/images/video-covers/_youtube/aaaaaaaaaaa.webp");
    await mkdir(path.dirname(cached), { recursive: true });
    await writeFile(cached, "already here");
    const fetchImpl = responder({
      "https://i.ytimg.com/vi/bbbbbbbbbbb/maxresdefault.jpg": await jpeg(1280),
    });
    const log = vi.fn();
    const result = await fetchCovers({
      root,
      ids: ["aaaaaaaaaaa", "bbbbbbbbbbb", "ccccccccccc"],
      fetchImpl,
      log,
    });
    expect(result).toEqual({
      saved: ["bbbbbbbbbbb"],
      skipped: ["aaaaaaaaaaa"],
      failed: ["ccccccccccc"],
    });
    expect(
      existsSync(path.join(root, "public/images/video-covers/_youtube/bbbbbbbbbbb.webp")),
    ).toBe(true);
    expect(await readFile(cached, "utf8")).toBe("already here");
    expect(log.mock.calls.some(([message]) => String(message).startsWith("WARN"))).toBe(true);
    // Nothing was requested for the one already cached
    expect(fetchImpl.mock.calls.every(([url]) => !String(url).includes("aaaaaaaaaaa"))).toBe(true);
    // Only i.ytimg.com is ever contacted
    expect(
      fetchImpl.mock.calls.every(([url]) => String(url).startsWith("https://i.ytimg.com/")),
    ).toBe(true);
  });
});
