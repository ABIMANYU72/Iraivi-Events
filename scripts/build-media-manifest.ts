/**
 * Reads the media folders and writes src/content/gallery/manifest.json: for every gallery service
 * the photos found in its folder (natural filename order) with width, height and a tiny blur
 * preview, the pictures the service files point at by `src`, plus the owner's video covers, the
 * cached YouTube covers and the testimonial photos. It also writes the two generated index files
 * that list the service and testimonial content files, so the owner only adds a file.
 *
 * Usage: npm run media:build   (runs automatically before dev and build)
 * Warnings never fail the run: photos over 4 MB or wider than 4000px, and photos with no alt text.
 */
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { GalleryServiceDef, GalleryServiceInput, MediaZone } from "../src/lib/media/schemas";
import { serviceFolder } from "../src/lib/media/schemas";
import type { ManifestPhoto, MediaImage, MediaManifest } from "../src/lib/media/manifest";

export const ZONES = ["milestone", "weddings"] as const;
const IMAGE_FILE = /\.(jpe?g|png|webp)$/i;
const MAX_BYTES = 4 * 1024 * 1024;
const MAX_WIDTH = 4000;

export const GALLERY_DIR = "src/content/gallery";
export const TESTIMONIALS_DIR = "src/content/testimonials";

/** "2.webp" before "10.webp", ignoring case. */
export function naturalSort(a: string, b: string): number {
  return a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });
}

type ImageInfo = MediaImage & { bytes: number };

/** Size (with the EXIF turn applied), a blur preview and the file size of one image. */
export async function readImage(file: string, publicPath: string): Promise<ImageInfo> {
  const [meta, info] = await Promise.all([sharp(file).metadata(), stat(file)]);
  const turned = (meta.orientation ?? 1) >= 5;
  const width = (turned ? meta.height : meta.width) ?? 0;
  const height = (turned ? meta.width : meta.height) ?? 0;
  const blur = await sharp(file).rotate().resize({ width: 10 }).webp({ quality: 35 }).toBuffer();
  return {
    src: publicPath,
    width,
    height,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
    bytes: info.size,
  };
}

async function listImages(dir: string): Promise<string[]> {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && IMAGE_FILE.test(entry.name))
      .map((entry) => entry.name)
      .sort(naturalSort);
  } catch {
    return [];
  }
}

type CaptionFile = Record<string, { caption?: string; alt?: string }>;

async function readCaptions(dir: string, warn: (message: string) => void): Promise<CaptionFile> {
  try {
    return JSON.parse(await readFile(path.join(dir, "captions.json"), "utf8")) as CaptionFile;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      warn(`${dir}/captions.json could not be read: ${(error as Error).message}`);
    }
    return {};
  }
}

function sizeWarnings(label: string, info: ImageInfo): string[] {
  const warnings: string[] = [];
  if (info.bytes > MAX_BYTES) {
    warnings.push(
      `${label} is ${(info.bytes / 1024 / 1024).toFixed(1)} MB (over 4 MB): compress it`,
    );
  }
  if (info.width > MAX_WIDTH) {
    warnings.push(`${label} is ${info.width}px wide (over ${MAX_WIDTH}px): resize it`);
  }
  return warnings;
}

export type BuildOptions = {
  /** Project root; defaults to the working directory */
  root?: string;
  /** The gallery service files, already loaded */
  services: GalleryServiceInput[];
  /** The owner's list of services per zone (src/content/gallery/services.ts) */
  serviceDefs: Record<MediaZone, GalleryServiceDef[]>;
};

export type BuildResult = { manifest: MediaManifest; warnings: string[] };

/** Builds the manifest in memory. Pure apart from reading the media folders. */
export async function buildManifest({
  root = process.cwd(),
  services,
  serviceDefs,
}: BuildOptions): Promise<BuildResult> {
  const warnings: string[] = [];
  const warn = (message: string) => warnings.push(message);
  const manifest: MediaManifest = {
    services: {},
    images: {},
    videoCovers: {},
    testimonialPhotos: {},
  };

  for (const zone of ZONES) {
    for (const def of serviceDefs[zone] ?? []) {
      const folder = serviceFolder({ zone, service: def.id });
      const dir = path.join(root, "public", folder);
      const files = await listImages(dir);
      const captions = await readCaptions(dir, warn);
      const listed = services.find((item) => item.zone === zone && item.service === def.id);
      const photos: ManifestPhoto[] = [];
      for (const file of files) {
        const info = await readImage(path.join(dir, file), `/${folder}/${file}`);
        const label = `${zone}/${def.id}/${file}`;
        warnings.push(...sizeWarnings(label, info));
        const fromJson = captions[file];
        const named = (listed?.items ?? []).some(
          (item) => item.type === "photo" && item.file === file,
        );
        if (!fromJson?.alt && !fromJson?.caption && !named) {
          warn(
            `${label} has no caption or alt text; using "${def.title.en}". Add it to captions.json`,
          );
        }
        const { bytes: _bytes, ...image } = info;
        void _bytes;
        photos.push({
          file,
          ...image,
          ...(fromJson?.caption ? { caption: fromJson.caption } : {}),
          ...(fromJson?.alt ? { alt: fromJson.alt } : {}),
        });
      }
      manifest.services[`${zone}/${def.id}`] = { folder, photos };
    }
  }

  // Photos a service file points at by public path (the Zone 2 photos that were already published)
  for (const service of services) {
    for (const item of service.items ?? []) {
      if (item.type !== "photo" || !item.src || manifest.images[item.src]) continue;
      try {
        const info = await readImage(path.join(root, "public", item.src), item.src);
        warnings.push(...sizeWarnings(item.src, info));
        const { bytes: _bytes, ...image } = info;
        void _bytes;
        manifest.images[item.src] = image;
      } catch {
        warn(`${service.zone}/${service.service}: ${item.src} could not be read`);
      }
    }
  }

  for (const zone of ZONES) {
    for (const file of await listImages(path.join(root, "public/images/video-covers", zone))) {
      const full = path.join(root, "public/images/video-covers", zone, file);
      const info = await readImage(full, `/images/video-covers/${zone}/${file}`);
      warnings.push(...sizeWarnings(`video cover ${zone}/${file}`, info));
      const { bytes: _bytes, ...image } = info;
      void _bytes;
      manifest.videoCovers[`${zone}/${file}`] = image;
    }
    for (const file of await listImages(path.join(root, "public/images/testimonials", zone))) {
      const full = path.join(root, "public/images/testimonials", zone, file);
      const info = await readImage(full, `/images/testimonials/${zone}/${file}`);
      warnings.push(...sizeWarnings(`testimonial photo ${zone}/${file}`, info));
      const { bytes: _bytes, ...image } = info;
      void _bytes;
      manifest.testimonialPhotos[`${zone}/${file}`] = image;
    }
  }
  for (const file of await listImages(path.join(root, "public/images/video-covers/_youtube"))) {
    const full = path.join(root, "public/images/video-covers/_youtube", file);
    const info = await readImage(full, `/images/video-covers/_youtube/${file}`);
    const { bytes: _bytes, ...image } = info;
    void _bytes;
    manifest.videoCovers[`_youtube/${file}`] = image;
  }

  return { manifest, warnings };
}

/** Content files in a folder: every .ts file except helpers, templates and generated indexes. */
export async function contentFiles(dir: string): Promise<string[]> {
  try {
    return (await readdir(dir))
      .filter(
        (name) =>
          name.endsWith(".ts") &&
          !name.startsWith("_") &&
          !name.endsWith(".generated.ts") &&
          name !== "index.ts" &&
          name !== "services.ts",
      )
      .sort(naturalSort);
  } catch {
    return [];
  }
}

const GENERATED_NOTE =
  "// Generated by scripts/build-media-manifest.ts (npm run media:build). Do not edit by hand.\n";

/** The service files of every zone, as "<zone>/<file>.ts", in zone and file name order. */
export async function serviceFiles(root: string): Promise<string[]> {
  const found: string[] = [];
  for (const zone of ZONES) {
    for (const file of await contentFiles(path.join(root, GALLERY_DIR, zone))) {
      found.push(`${zone}/${file}`);
    }
  }
  return found;
}

/** The generated index modules: an import per content file, in file name order. */
export function indexSource(kind: "services" | "testimonials", files: string[]): string {
  const names = files.map((file, index) => ({
    file: file.replace(/\.ts$/, ""),
    name: `item${index}`,
  }));
  const type = kind === "services" ? "GalleryServiceInput" : "TestimonialInput";
  const exported = kind === "services" ? "galleryServiceInputs" : "testimonialInputs";
  const imports = names.map(({ file, name }) => `import ${name} from "./${file}";`).join("\n");
  return (
    `${GENERATED_NOTE}import type { ${type} } from "@/lib/media/schemas";\n` +
    `${imports}${imports ? "\n" : ""}\n` +
    `export const ${exported}: ${type}[] = [${names.map(({ name }) => name).join(", ")}];\n`
  );
}

async function writeIfChanged(file: string, content: string): Promise<void> {
  try {
    if ((await readFile(file, "utf8")) === content) return;
  } catch {
    // not there yet
  }
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

export async function writeIndexes(
  root: string,
): Promise<{ services: string[]; testimonials: string[] }> {
  const services = await serviceFiles(root);
  const testimonials = await contentFiles(path.join(root, TESTIMONIALS_DIR));
  await writeIfChanged(
    path.join(root, GALLERY_DIR, "services.generated.ts"),
    indexSource("services", services),
  );
  await writeIfChanged(
    path.join(root, TESTIMONIALS_DIR, "items.generated.ts"),
    indexSource("testimonials", testimonials),
  );
  return { services, testimonials };
}

/** Loads content files with the TypeScript loader of this script. */
export function loadDefaults<T>(root: string, dir: string, files: string[]): T[] {
  return files.map((file) => {
    // The files are TypeScript with path aliases; tsx resolves both at run time
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require(path.join(root, dir, file)) as { default: T };
    return mod.default;
  });
}

/** The owner's list of gallery services per zone (src/content/gallery/services.ts). */
export function loadServiceDefs(root: string): Record<MediaZone, GalleryServiceDef[]> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const mod = require(path.join(root, GALLERY_DIR, "services")) as {
    galleryServices: Record<MediaZone, GalleryServiceDef[]>;
  };
  return mod.galleryServices;
}

export async function run(root = process.cwd()): Promise<number> {
  const { services: serviceFileList } = await writeIndexes(root);
  const services = loadDefaults<GalleryServiceInput>(root, GALLERY_DIR, serviceFileList);
  const { manifest, warnings } = await buildManifest({
    root,
    services,
    serviceDefs: loadServiceDefs(root),
  });
  const target = path.join(root, GALLERY_DIR, "manifest.json");
  await writeIfChanged(target, `${JSON.stringify(manifest, null, 2)}\n`);
  for (const message of warnings) process.stderr.write(`WARN ${message}\n`);
  const folders = Object.values(manifest.services);
  const photos = folders.reduce((sum, a) => sum + a.photos.length, 0);
  process.stdout.write(
    `Media manifest: ${folders.length} gallery services, ${photos} folder photos, ` +
      `${Object.keys(manifest.images).length} linked photos, ` +
      `${Object.keys(manifest.videoCovers).length} video covers, ` +
      `${Object.keys(manifest.testimonialPhotos).length} testimonial photos.\n`,
  );
  return 0;
}

if (require.main === module) {
  run().catch((error: unknown) => {
    process.stderr.write(`Media manifest failed: ${String(error)}\n`);
    process.exitCode = 1;
  });
}
