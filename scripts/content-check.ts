/**
 * Checks the gallery and testimonial content before a build and fails with a message that names the
 * file. Errors stop the build; warnings only print.
 *
 * Usage: npm run content:check            (prebuild runs it with --production)
 *
 * Errors: a service list entry that is not valid or repeated (src/content/gallery/services.ts), a
 * gallery file that is not valid, repeated, filed under the wrong zone or service, or for a service
 * that is not in the list; a missing or false-looking consentGiven, an unparsable YouTube value, a
 * photo named by `file` or `src` that is not on disk, duplicate testimonial ids, a testimonial
 * workSlug with no matching case study in the same zone, a testimonial photo that is not on disk,
 * and (with --production) SHOW_DEV_FIXTURES=true.
 * Warnings: a service folder with pictures but no gallery file (so nothing would show), a gallery
 * file with consentGiven false that has pictures, a picture folder that is not a listed service, a
 * video cover named but missing, a video with no resolvable cover, and a YouTube ID used twice.
 * A testimonial workSlug that points to a case study which exists but is hidden is NOT an error.
 */
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { CaseStudy } from "../src/content/case-studies/types";
import {
  galleryServiceDefSchema,
  galleryServiceSchema,
  serviceFolder,
  testimonialSchema,
} from "../src/lib/media/schemas";
import type {
  GalleryServiceDef,
  GalleryServiceInput,
  MediaZone,
  TestimonialInput,
  VideoInput,
} from "../src/lib/media/schemas";
import { parseYoutube } from "../src/lib/youtube";
import {
  GALLERY_DIR,
  TESTIMONIALS_DIR,
  ZONES,
  loadDefaults,
  loadServiceDefs,
  serviceFiles,
} from "./build-media-manifest";

export type CheckInput = {
  /** The owner's list of services per zone */
  serviceDefs: Record<MediaZone, GalleryServiceDef[]>;
  /** Each gallery file with its path (src/content/gallery/<zone>/<file>.ts) */
  services: Array<{ file: string; value: GalleryServiceInput }>;
  testimonials: Array<{ file: string; value: TestimonialInput }>;
  caseStudies: Array<Pick<CaseStudy, "slug" | "zone">>;
  /** True for a file under public/ (path relative to public/) */
  fileExists: (publicPath: string) => boolean;
  /** Sub-folders of a public folder; empty when it does not exist */
  listFolders: (publicPath: string) => string[];
  /** Picture files in a public folder; empty when it does not exist */
  listPictures: (publicPath: string) => string[];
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

  // The owner's service list
  const listed = new Set<string>();
  for (const zone of ZONES) {
    for (const def of input.serviceDefs[zone] ?? []) {
      const where = `${GALLERY_DIR}/services.ts (${zone})`;
      const parsed = galleryServiceDefSchema.safeParse(def);
      if (!parsed.success) {
        error(`${where}: ${issuesOf(parsed.error)}`);
        continue;
      }
      const key = `${zone}/${parsed.data.id}`;
      if (listed.has(key)) error(`${where}: duplicate service id "${parsed.data.id}"`);
      listed.add(key);
    }
  }

  // The gallery files
  const filed = new Set<string>();
  const checked: Array<{ zone: MediaZone; service: string; consent: boolean }> = [];
  for (const { file, value } of input.services) {
    const parsed = galleryServiceSchema.safeParse(value);
    if (!parsed.success) {
      error(`${file}: ${issuesOf(parsed.error)}`);
      continue;
    }
    const data = parsed.data;
    const key = `${data.zone}/${data.service}`;
    if (filed.has(key))
      error(`${file}: a second file for service "${data.service}" in ${data.zone}`);
    filed.add(key);
    if (!listed.has(key)) {
      error(
        `${file}: service "${data.service}" is not in the ${data.zone} list in ${GALLERY_DIR}/services.ts`,
      );
    }
    if (!file.endsWith(`/${data.zone}/${data.service}.ts`)) {
      error(`${file}: this file should be named ${GALLERY_DIR}/${data.zone}/${data.service}.ts`);
    }
    checked.push({ zone: data.zone, service: data.service, consent: data.consentGiven });

    const folder = serviceFolder(data);
    for (const item of data.items) {
      if (item.type === "video") {
        checkVideo(item, data.zone, file, input, result, seenYoutube);
        continue;
      }
      if (item.file && !input.fileExists(`${folder}/${item.file}`)) {
        error(`${file}: photo file "${item.file}" is not in public/${folder}/`);
      }
      if (item.src && !input.fileExists(item.src.replace(/^\//, ""))) {
        error(`${file}: photo "${item.src}" is not in public/`);
      }
    }
  }

  // Folders and files that do not line up
  for (const zone of ZONES) {
    const base = `images/gallery/${zone}`;
    for (const folder of input.listFolders(base)) {
      if (!listed.has(`${zone}/${folder}`)) {
        result.warnings.push(
          `public/${base}/${folder}/ is not a service in ${GALLERY_DIR}/services.ts (${zone}); its pictures are not shown`,
        );
      }
    }
  }
  for (const key of listed) {
    const [zone, service] = key.split("/") as [MediaZone, string];
    const pictures = input.listPictures(serviceFolder({ zone, service }));
    const file = checked.find((item) => item.zone === zone && item.service === service);
    if (!file && pictures.length > 0) {
      result.warnings.push(
        `public/${serviceFolder({ zone, service })}/ has pictures but there is no ${GALLERY_DIR}/${zone}/${service}.ts, so nothing shows (see ${GALLERY_DIR}/_template.ts)`,
      );
    } else if (file && !file.consent && pictures.length > 0) {
      result.warnings.push(
        `${GALLERY_DIR}/${zone}/${service}.ts has consentGiven false, so its ${pictures.length} picture(s) are not shown`,
      );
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
  return result;
}

const IMAGE_FILE = /\.(jpe?g|png|webp)$/i;

async function run(): Promise<number> {
  const root = process.cwd();
  const publicDir = path.join(root, "public");
  const serviceFileList = await serviceFiles(root);
  const testimonialFiles = readFiles(TESTIMONIALS_DIR);
  const services = loadDefaults<GalleryServiceInput>(root, GALLERY_DIR, serviceFileList);
  const testimonials = loadDefaults<TestimonialInput>(root, TESTIMONIALS_DIR, testimonialFiles);
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { allCaseStudies } = require(path.join(root, "src/content/case-studies")) as {
    allCaseStudies: CaseStudy[];
  };

  const result = checkContent({
    serviceDefs: loadServiceDefs(root),
    services: serviceFileList.map((file, i) => ({
      file: `${GALLERY_DIR}/${file}`,
      value: services[i]!,
    })),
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
    listPictures: (p) => {
      try {
        return readdirSync(path.join(publicDir, p)).filter((name) => IMAGE_FILE.test(name));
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
    `Content check passed: ${services.length} gallery services, ${testimonials.length} testimonials` +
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
  run().then(
    (code) => {
      process.exitCode = code;
    },
    (error: unknown) => {
      process.stderr.write(`Content check failed: ${String(error)}\n`);
      process.exitCode = 1;
    },
  );
}
