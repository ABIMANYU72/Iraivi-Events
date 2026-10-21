/**
 * Checks the gallery and testimonial content before a build and fails with a message that names the
 * file. Errors stop the build; warnings only print.
 *
 * Usage: npm run content:check            (prebuild runs it with --production)
 *
 * Errors: duplicate album slugs (per zone) or testimonial ids, a missing or false-looking
 * consentGiven, an unparsable YouTube value, a workSlug with no matching case study in the same zone,
 * a named photo, album cover, testimonial photo or caption file that is not on disk, and (with
 * --production) SHOW_DEV_FIXTURES=true.
 * Warnings: an album folder with no album file, a video cover named but missing, a video with no
 * resolvable cover, and a YouTube ID used twice.
 * A workSlug that points to a case study which exists but is hidden is NOT an error.
 */
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { CaseStudy } from "../src/content/case-studies/types";
import { albumFolder, albumSchema, testimonialSchema } from "../src/lib/media/schemas";
import type { AlbumInput, TestimonialInput, VideoInput } from "../src/lib/media/schemas";
import { parseYoutube } from "../src/lib/youtube";
import { loadDefaults, GALLERY_DIR, TESTIMONIALS_DIR, ZONES } from "./build-media-manifest";

export type CheckInput = {
  albums: Array<{ file: string; value: AlbumInput }>;
  testimonials: Array<{ file: string; value: TestimonialInput }>;
  caseStudies: Array<Pick<CaseStudy, "slug" | "zone">>;
  /** True for a file under public/ (path relative to public/) */
  fileExists: (publicPath: string) => boolean;
  /** Sub-folders of a public folder; empty when it does not exist */
  listFolders: (publicPath: string) => string[];
  /** Cached YouTube covers, by video ID */
  hasCachedCover: (youtubeId: string) => boolean;
  production?: boolean;
  fixturesFlag?: string;
};

export type CheckResult = { errors: string[]; warnings: string[] };

function issuesOf(error: { issues: Array<{ path: PropertyKey[]; message: string }> }): string {
  return error.issues.map((i) => `${i.path.join(".") || "(file)"}: ${i.message}`).join("; ");
}

function checkVideo(
  video: VideoInput,
  zone: string,
  where: string,
  input: CheckInput,
  result: CheckResult,
  seenIds: Map<string, string>,
): void {
  const parsed = parseYoutube(video.youtube);
  if (!parsed) return; // the schema already reported it
  const earlier = seenIds.get(parsed.id);
  if (earlier) {
    result.warnings.push(`${where}: YouTube ID ${parsed.id} is also used in ${earlier}`);
  } else {
    seenIds.set(parsed.id, where);
  }
  let hasCover = false;
  if (video.cover) {
    if (input.fileExists(`images/video-covers/${zone}/${video.cover}`)) hasCover = true;
    else {
      result.warnings.push(
        `${where}: video "${video.id}" names cover "${video.cover}" but images/video-covers/${zone}/${video.cover} is missing`,
      );
    }
  }
  if (!hasCover && !input.hasCachedCover(parsed.id)) {
    result.warnings.push(
      `${where}: video "${video.id}" has no cover; run "npm run media:covers" or add a cover file`,
    );
  }
}

/** The whole check, pure apart from the injected file lookups, so it can be tested. */
export function checkContent(input: CheckInput): CheckResult {
  const result: CheckResult = { errors: [], warnings: [] };
  const error = (message: string) => result.errors.push(message);
  const seenYoutube = new Map<string, string>();

  if (input.production && input.fixturesFlag === "true") {
    error("SHOW_DEV_FIXTURES=true is not allowed in a production build. Set it to false.");
  }

  const slugs = new Set<string>();
  const albumFolders = new Set<string>();
  for (const { file, value } of input.albums) {
    const where = `${file}`;
    const parsed = albumSchema.safeParse(value);
    if (!parsed.success) {
      error(`${where}: ${issuesOf(parsed.error)}`);
      continue;
    }
    const album = parsed.data;
    const key = `${album.zone}/${album.slug}`;
    if (slugs.has(key))
      error(`${where}: duplicate album slug "${album.slug}" in zone ${album.zone}`);
    slugs.add(key);
    const folder = albumFolder(album);
    albumFolders.add(folder);

    if (
      album.workSlug &&
      !input.caseStudies.some((s) => s.zone === album.zone && s.slug === album.workSlug)
    ) {
      error(
        `${where}: workSlug "${album.workSlug}" does not match any case study in zone ${album.zone}`,
      );
    }
    const named = [
      ...(album.cover ? [{ what: "cover", name: album.cover }] : []),
      ...Object.keys(album.captions ?? {}).map((name) => ({ what: "caption", name })),
    ];
    for (const { what, name } of named) {
      if (!input.fileExists(`${folder}/${name}`)) {
        error(`${where}: ${what} file "${name}" is not in public/${folder}/`);
      }
    }
    for (const video of album.videos) {
      checkVideo(video, album.zone, where, input, result, seenYoutube);
    }
  }

  const ids = new Set<string>();
  for (const { file, value } of input.testimonials) {
    const parsed = testimonialSchema.safeParse(value);
    if (!parsed.success) {
      error(`${file}: ${issuesOf(parsed.error)}`);
      continue;
    }
    const item = parsed.data;
    if (ids.has(item.id)) error(`${file}: duplicate testimonial id "${item.id}"`);
    ids.add(item.id);
    if (
      item.workSlug &&
      !input.caseStudies.some((s) => s.zone === item.zone && s.slug === item.workSlug)
    ) {
      error(
        `${file}: workSlug "${item.workSlug}" does not match any case study in zone ${item.zone}`,
      );
    }
    if (item.photo && !input.fileExists(`images/testimonials/${item.zone}/${item.photo}`)) {
      error(`${file}: photo "${item.photo}" is not in public/images/testimonials/${item.zone}/`);
    }
    if (item.video) checkVideo(item.video, item.zone, file, input, result, seenYoutube);
  }

  for (const zone of ZONES) {
    for (const folder of input.listFolders(`images/gallery/${zone}`)) {
      const relative = `images/gallery/${zone}/${folder}`;
      if (!albumFolders.has(relative)) {
        result.warnings.push(
          `public/${relative}/ has no album file; add src/content/gallery/${folder}.ts (see _template.ts)`,
        );
      }
    }
  }
  return result;
}

function run(): number {
  const root = process.cwd();
  const publicDir = path.join(root, "public");
  const albumFiles = readFiles(GALLERY_DIR);
  const testimonialFiles = readFiles(TESTIMONIALS_DIR);
  const albums = loadDefaults<AlbumInput>(root, GALLERY_DIR, albumFiles);
  const testimonials = loadDefaults<TestimonialInput>(root, TESTIMONIALS_DIR, testimonialFiles);
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { allCaseStudies } = require(path.join(root, "src/content/case-studies")) as {
    allCaseStudies: CaseStudy[];
  };

  const result = checkContent({
    albums: albumFiles.map((file, i) => ({ file: `${GALLERY_DIR}/${file}`, value: albums[i]! })),
    testimonials: testimonialFiles.map((file, i) => ({
      file: `${TESTIMONIALS_DIR}/${file}`,
      value: testimonials[i]!,
    })),
    caseStudies: allCaseStudies,
    fileExists: (p) => existsSync(path.join(publicDir, p)),
    listFolders: (p) => {
      try {
        return readdirSync(path.join(publicDir, p), { withFileTypes: true })
          .filter((entry) => entry.isDirectory())
          .map((entry) => entry.name);
      } catch {
        return [];
      }
    },
    hasCachedCover: (id) =>
      existsSync(path.join(publicDir, `images/video-covers/_youtube/${id}.webp`)),
    production: process.argv.includes("--production"),
    fixturesFlag: process.env.SHOW_DEV_FIXTURES,
  });

  for (const message of result.warnings) process.stderr.write(`WARN  ${message}\n`);
  for (const message of result.errors) process.stderr.write(`ERROR ${message}\n`);
  if (result.errors.length > 0) {
    process.stderr.write(`\nContent check failed with ${result.errors.length} error(s).\n`);
    return 1;
  }
  process.stdout.write(
    `Content check passed: ${albums.length} albums, ${testimonials.length} testimonials` +
      `${result.warnings.length ? `, ${result.warnings.length} warning(s)` : ""}.\n`,
  );
  return 0;

  function readFiles(dir: string): string[] {
    // Same file rules as the manifest builder, read synchronously
    return readdirSync(path.join(root, dir))
      .filter(
        (name) =>
          name.endsWith(".ts") &&
          !name.startsWith("_") &&
          !name.endsWith(".generated.ts") &&
          name !== "index.ts",
      )
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true, sensitivity: "base" }));
  }
}

if (require.main === module) {
  process.exitCode = run();
}
