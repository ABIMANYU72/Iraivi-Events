import { features } from "@/config/features";
import { galleryServiceInputs } from "@/content/gallery/services.generated";
import { galleryServices } from "@/content/gallery/services";
import { t, type LocalizedString } from "@/lib/utils";
import { resolveVideo, type ResolvedVideo } from "./covers";
import { fixturesEnabled, loadFixtureGalleryItems } from "./fixtures";
import { mediaManifest, serviceKey, type MediaImage, type MediaManifest } from "./manifest";
import {
  galleryServiceSchema,
  type GalleryLevel,
  type GalleryServiceData,
  type GalleryServiceDef,
  type GalleryServiceInput,
  type MediaZone,
} from "./schemas";
import type { MediaFlags } from "./shared";

/** What a slide shows: a photo (with its caption and level) or a video (cover and play button). */
export type ServiceItem = (
  | {
      kind: "photo";
      image: MediaImage;
      alt: string;
      caption: string;
      level?: GalleryLevel;
    }
  | {
      kind: "video";
      video: ResolvedVideo;
      /** The accessible title of the video */
      title: string;
      caption: string;
    }
) & {
  /** Unique within a service */
  key: string;
  /** From a file marked isSample: shown with a "Sample" badge */
  sample: boolean;
  /** Only the dev fixtures set this */
  fixture?: boolean;
};

export type ResolvedGalleryService = {
  zone: MediaZone;
  id: string;
  title: LocalizedString;
  summary?: LocalizedString;
  /** The items that may be shown, in order: listed items first, then folder photos by file name */
  items: ServiceItem[];
};

type ServiceFile = {
  /** False hides every item of the file */
  consentGiven: boolean;
  sample: boolean;
  items: ServiceItem[];
};

/**
 * Joins one service file with the media manifest: the listed items first (photos by `file` or
 * `src`, videos with their resolved cover), then every other picture found in the service's
 * folder, sorted by file name, with the caption from captions.json or else the service title.
 * A listed picture that is not in the manifest is skipped, never shown broken.
 */
export function resolveServiceFile(
  def: GalleryServiceDef,
  zone: MediaZone,
  input: GalleryServiceInput | undefined,
  manifest: MediaManifest = mediaManifest,
): ServiceFile {
  let data: GalleryServiceData | undefined;
  if (input) {
    const parsed = galleryServiceSchema.safeParse(input);
    if (!parsed.success) {
      const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
      throw new Error(`Gallery service ${zone}/${def.id} is not valid: ${issues}`);
    }
    data = parsed.data;
  }
  const sample = data?.isSample ?? false;
  const folder = manifest.services[serviceKey(zone, def.id)]?.photos ?? [];
  const items: ServiceItem[] = [];
  const listed = new Set<string>();
  const title = t(def.title);

  for (const item of data?.items ?? []) {
    if (item.type === "video") {
      items.push({
        kind: "video",
        key: `v:${item.id}`,
        video: resolveVideo(item, zone, manifest),
        title: t(item.title),
        caption: item.caption ? t(item.caption) : t(item.title),
        sample,
      });
      continue;
    }
    const found = item.file
      ? folder.find((photo) => photo.file === item.file)
      : item.src
        ? manifest.images[item.src]
        : undefined;
    if (!found) continue;
    const { src, width, height, blur } = found;
    listed.add(src);
    items.push({
      kind: "photo",
      key: `p:${src}`,
      image: { src, width, height, ...(blur ? { blur } : {}) },
      alt: item.alt ? t(item.alt) : t(item.caption),
      caption: t(item.caption),
      ...(item.level ? { level: item.level } : {}),
      sample,
    });
  }

  for (const photo of folder) {
    if (listed.has(photo.src)) continue;
    const { src, width, height, blur } = photo;
    const caption = photo.caption ?? title;
    items.push({
      kind: "photo",
      key: `p:${src}`,
      image: { src, width, height, ...(blur ? { blur } : {}) },
      alt: photo.alt ?? caption,
      caption,
      sample,
    });
  }
  return { consentGiven: data?.consentGiven ?? false, sample, items };
}

/** Without consent never; samples only while SHOW_SAMPLE_CONTENT is on. */
export function isFileVisible(
  file: Pick<ServiceFile, "consentGiven" | "sample">,
  flags: MediaFlags = features,
): boolean {
  if (!file.consentGiven) return false;
  if (file.sample && !flags.SHOW_SAMPLE_CONTENT) return false;
  return true;
}

export type GalleryOptions = {
  flags?: MediaFlags;
  /** The owner's services per zone; defaults to src/content/gallery/services.ts */
  defs?: Record<MediaZone, GalleryServiceDef[]>;
  /** The service files; default to the content files */
  inputs?: GalleryServiceInput[];
  manifest?: MediaManifest;
  /** Dev fixture items by "<zone>/<service-id>"; default to the fixtures when they are on */
  fixtures?: Record<string, ServiceItem[]>;
  /** Leave the dev fixtures out (the sitemap and indexing decisions) */
  excludeFixtures?: boolean;
};

/**
 * The services of a zone that have something to show, in the owner's order. A service whose items
 * are all hidden (no consent, a hidden sample, or nothing yet) is left out.
 */
export function getVisibleGalleryServices(
  zone: MediaZone,
  {
    flags = features,
    defs = galleryServices,
    inputs = galleryServiceInputs,
    manifest = mediaManifest,
    fixtures,
    excludeFixtures = false,
  }: GalleryOptions = {},
): ResolvedGalleryService[] {
  const fixtureItems = excludeFixtures
    ? {}
    : (fixtures ?? (fixturesEnabled() ? loadFixtureGalleryItems() : {}));
  const result: ResolvedGalleryService[] = [];
  for (const def of defs[zone] ?? []) {
    const file = resolveServiceFile(
      def,
      zone,
      inputs.find((input) => input.zone === zone && input.service === def.id),
      manifest,
    );
    const items = [
      ...(isFileVisible(file, flags) ? file.items : []),
      ...(fixtureItems[serviceKey(zone, def.id)] ?? []),
    ];
    if (items.length === 0) continue;
    result.push({
      zone,
      id: def.id,
      title: def.title,
      ...(def.summary ? { summary: def.summary } : {}),
      items,
    });
  }
  return result;
}

/** Zone 1: the two groups, each with its zone's services exactly as that zone's own Gallery shows them. */
export function getGalleryGroups(
  options: GalleryOptions = {},
): Array<{ zone: MediaZone; services: ResolvedGalleryService[] }> {
  return (["milestone", "weddings"] as const).map((zone) => ({
    zone,
    services: getVisibleGalleryServices(zone, options),
  }));
}

/** True when the zone (or either zone) has at least one visible item. */
export function galleryHasItems(
  zone: MediaZone | "all" = "all",
  options: GalleryOptions = {},
): boolean {
  const zones = zone === "all" ? (["milestone", "weddings"] as const) : [zone];
  return zones.some((z) => getVisibleGalleryServices(z, options).length > 0);
}
