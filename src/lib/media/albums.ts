import { features } from "@/config/features";
import { albumInputs } from "@/content/gallery/albums.generated";
import { getMilestoneCaseStudies, getWeddingsCaseStudies } from "@/lib/caseStudies";
import { allCaseStudies } from "@/content/case-studies";
import type { CaseStudy } from "@/content/case-studies/types";
import { t, type LocalizedString } from "@/lib/utils";
import { resolveVideo, type ResolvedVideo } from "./covers";
import { fixturesEnabled, loadFixtureAlbums } from "./fixtures";
import {
  albumKey,
  mediaManifest,
  type ManifestPhoto,
  type MediaImage,
  type MediaManifest,
} from "./manifest";
import { albumSchema, type AlbumData, type AlbumInput, type MediaZone } from "./schemas";

export type ResolvedPhoto = MediaImage & {
  file: string;
  alt: string;
  caption?: LocalizedString;
};

export type ResolvedAlbum = Omit<AlbumData, "videos" | "captions" | "cover" | "folder"> & {
  /** In natural filename order */
  photos: ResolvedPhoto[];
  /** The named cover, else the first photo, else the first video cover; none means the ornamental panel */
  cover?: MediaImage;
  videos: ResolvedVideo[];
  /** Only the dev fixtures set this */
  fixture?: boolean;
};

export type MediaFlags = { SHOW_SAMPLE_CONTENT: boolean };

function photoFor(album: AlbumData, photo: ManifestPhoto, index: number): ResolvedPhoto {
  const inline = album.captions?.[photo.file];
  const caption: LocalizedString | undefined =
    inline?.caption ?? (photo.caption ? { en: photo.caption } : undefined);
  const alt =
    (inline?.alt ? t(inline.alt) : undefined) ??
    photo.alt ??
    (caption ? t(caption) : undefined) ??
    `${t(album.title)}, photo ${index + 1}`;
  const { file, src, width, height, blur } = photo;
  return {
    file,
    src,
    width,
    height,
    ...(blur ? { blur } : {}),
    alt,
    ...(caption ? { caption } : {}),
  };
}

/** Validates one album file and joins it with the media manifest. Throws a message naming the album. */
export function resolveAlbum(
  input: AlbumInput,
  manifest: MediaManifest = mediaManifest,
): ResolvedAlbum {
  const parsed = albumSchema.safeParse(input);
  if (!parsed.success) {
    const label = `${input.zone}/${input.slug}`;
    const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Album ${label} is not valid: ${issues}`);
  }
  const album = parsed.data;
  const entry = manifest.albums[albumKey(album.zone, album.slug)];
  const photos = (entry?.photos ?? []).map((photo, index) => photoFor(album, photo, index));
  const videos = album.videos.map((video) => resolveVideo(video, album.zone, manifest));
  const named = album.cover ? photos.find((photo) => photo.file === album.cover) : undefined;
  const { videos: _videos, captions: _captions, cover: _cover, folder: _folder, ...rest } = album;
  void [_videos, _captions, _cover, _folder];
  const cover = named ?? photos[0] ?? videos.find((video) => video.cover)?.cover;
  return { ...rest, photos, videos, ...(cover ? { cover } : {}) };
}

let cached: ResolvedAlbum[] | undefined;

/** Every album, visible or not, from the content files (and the fixtures in development). */
export function getAllAlbums(): ResolvedAlbum[] {
  if (process.env.NODE_ENV === "production") {
    cached ??= albumInputs.map((input) => resolveAlbum(input));
    return cached;
  }
  return [
    ...albumInputs.map((input) => resolveAlbum(input)),
    ...(fixturesEnabled() ? loadFixtureAlbums() : []),
  ];
}

/** Without consent never; samples only while SHOW_SAMPLE_CONTENT is on. */
export function isAlbumVisible(album: ResolvedAlbum, flags: MediaFlags = features): boolean {
  if (!album.consentGiven) return false;
  if (album.isSample && !flags.SHOW_SAMPLE_CONTENT) return false;
  return true;
}

/** Newest first (an album with no date goes last), then by title. */
export function compareAlbums(a: ResolvedAlbum, b: ResolvedAlbum): number {
  if (a.date && b.date && a.date !== b.date) return a.date < b.date ? 1 : -1;
  if (a.date && !b.date) return -1;
  if (!a.date && b.date) return 1;
  return t(a.title).localeCompare(t(b.title), "en");
}

export type AlbumQuery = {
  zone?: MediaZone | "all";
  list?: ResolvedAlbum[];
  flags?: MediaFlags;
};

export function getVisibleAlbums({
  zone = "all",
  list = getAllAlbums(),
  flags = features,
}: AlbumQuery = {}): ResolvedAlbum[] {
  return list
    .filter((album) => isAlbumVisible(album, flags))
    .filter((album) => zone === "all" || album.zone === zone)
    .sort(compareAlbums);
}

export function getAlbum(
  zone: MediaZone,
  slug: string,
  options: Omit<AlbumQuery, "zone"> = {},
): ResolvedAlbum | undefined {
  return getVisibleAlbums({ ...options, zone }).find((album) => album.slug === slug);
}

/** The albums before and after this one within its zone, in gallery order. */
export function getNeighbours(
  album: ResolvedAlbum,
  options: Omit<AlbumQuery, "zone"> = {},
): { previous?: ResolvedAlbum; next?: ResolvedAlbum } {
  const list = getVisibleAlbums({ ...options, zone: album.zone });
  const index = list.findIndex((item) => item.slug === album.slug);
  if (index === -1) return {};
  return { previous: list[index - 1], next: list[index + 1] };
}

export function albumCounts(album: Pick<ResolvedAlbum, "photos" | "videos">): {
  photos: number;
  videos: number;
} {
  return { photos: album.photos.length, videos: album.videos.length };
}

/** "12 photos", "1 video" */
export function countLabel(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}

export type WorkState = "visible" | "hidden" | "missing";

/**
 * Looks up the case study an album or testimonial belongs to, in its own zone. "hidden" means it
 * exists but is not shown (no consent, a hidden sample); that only hides the button, it is not an
 * error. "missing" means no such case study at all, which `npm run content:check` reports.
 */
export function resolveWork(
  zone: MediaZone,
  workSlug: string,
  options: { caseStudies?: CaseStudy[]; flags?: MediaFlags } = {},
): { state: WorkState; study?: CaseStudy } {
  const { caseStudies = allCaseStudies, flags = features } = options;
  const exists = caseStudies.find((study) => study.zone === zone && study.slug === workSlug);
  if (!exists) return { state: "missing" };
  const shown = (zone === "milestone" ? getMilestoneCaseStudies : getWeddingsCaseStudies)({
    list: caseStudies,
    flags,
  }).find((study) => study.slug === workSlug);
  return shown ? { state: "visible", study: shown } : { state: "hidden" };
}

/** The visible case study of an item with a workSlug, or undefined (no button then). */
export function getVisibleWork(
  zone: MediaZone,
  workSlug: string | undefined,
  options: { caseStudies?: CaseStudy[]; flags?: MediaFlags } = {},
): CaseStudy | undefined {
  return workSlug ? resolveWork(zone, workSlug, options).study : undefined;
}

/** The first visible album that belongs to a case study. */
export function getAlbumForWork(
  zone: MediaZone,
  workSlug: string,
  options: Omit<AlbumQuery, "zone"> = {},
): ResolvedAlbum | undefined {
  return getVisibleAlbums({ ...options, zone }).find((album) => album.workSlug === workSlug);
}

/* ---- Filters (gallery index) ---- */

export type MediaTypeFilter = "all" | "photos" | "videos";

export type GalleryQuery = {
  type: MediaTypeFilter;
  /** Event-type slug, or "all" */
  event: string;
  /** Zone 1 only */
  zone: MediaZone | "all";
};

/** A URL-friendly id for an event type, for example "60th-70th-80th-wedding-ceremony". */
export function slugifyEventType(label: string): string {
  return label
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type RawParams = Record<string, string | string[] | undefined>;

function single(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Reads ?type=, ?event= and ?zone=; anything unknown means "all". */
export function parseGalleryQuery(params: RawParams, events: string[]): GalleryQuery {
  const type = single(params.type);
  const event = single(params.event);
  const zone = single(params.zone);
  return {
    type: type === "photos" || type === "videos" ? type : "all",
    event: event && events.includes(event) ? event : "all",
    zone: zone === "milestone" || zone === "weddings" ? zone : "all",
  };
}

/** The event types present in the albums, in first-seen order. */
export function eventTypeOptions(albums: Array<{ eventType: LocalizedString }>): {
  slug: string;
  label: string;
}[] {
  const seen = new Map<string, string>();
  for (const album of albums) {
    const label = t(album.eventType);
    const slug = slugifyEventType(label);
    if (!seen.has(slug)) seen.set(slug, label);
  }
  return Array.from(seen, ([slug, label]) => ({ slug, label }));
}

export function filterAlbums(albums: ResolvedAlbum[], query: GalleryQuery): ResolvedAlbum[] {
  return albums.filter((album) => {
    if (query.zone !== "all" && album.zone !== query.zone) return false;
    if (query.event !== "all" && slugifyEventType(t(album.eventType)) !== query.event) return false;
    if (query.type === "photos" && album.photos.length === 0) return false;
    if (query.type === "videos" && album.videos.length === 0) return false;
    return true;
  });
}
