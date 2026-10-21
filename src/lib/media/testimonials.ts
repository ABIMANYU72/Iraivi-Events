import { features } from "@/config/features";
import { testimonialInputs } from "@/content/testimonials/items.generated";
import { t } from "@/lib/utils";
import { resolveVideo, type ResolvedVideo } from "./covers";
import { fixturesEnabled, loadFixtureTestimonials } from "./fixtures";
import { mediaManifest, type MediaImage, type MediaManifest } from "./manifest";
import {
  testimonialSchema,
  type MediaZone,
  type TestimonialData,
  type TestimonialInput,
} from "./schemas";
import { slugifyEventType, type MediaFlags } from "./albums";

export type ResolvedTestimonial = Omit<TestimonialData, "video" | "photo"> & {
  photo?: MediaImage;
  video?: ResolvedVideo;
  /** Only the dev fixtures set this */
  fixture?: boolean;
};

/** Validates one testimonial file and joins it with the media manifest. */
export function resolveTestimonial(
  input: TestimonialInput,
  manifest: MediaManifest = mediaManifest,
): ResolvedTestimonial {
  const parsed = testimonialSchema.safeParse(input);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Testimonial ${input.id} is not valid: ${issues}`);
  }
  const { video, photo, ...rest } = parsed.data;
  const image = photo ? manifest.testimonialPhotos[`${rest.zone}/${photo}`] : undefined;
  return {
    ...rest,
    ...(image ? { photo: image } : {}),
    ...(video ? { video: resolveVideo(video, rest.zone, manifest) } : {}),
  };
}

let cached: ResolvedTestimonial[] | undefined;

export function getAllTestimonials(): ResolvedTestimonial[] {
  if (process.env.NODE_ENV === "production") {
    cached ??= testimonialInputs.map((input) => resolveTestimonial(input));
    return cached;
  }
  return [
    ...testimonialInputs.map((input) => resolveTestimonial(input)),
    ...(fixturesEnabled() ? loadFixtureTestimonials() : []),
  ];
}

/** Without consent never; samples only while SHOW_SAMPLE_CONTENT is on. */
export function isTestimonialVisible(
  item: ResolvedTestimonial,
  flags: MediaFlags = features,
): boolean {
  if (!item.consentGiven) return false;
  if (item.isSample && !flags.SHOW_SAMPLE_CONTENT) return false;
  return true;
}

/** `order` first (lower first), then newest first; ties keep the file order. */
export function compareTestimonials(a: ResolvedTestimonial, b: ResolvedTestimonial): number {
  const orderA = a.order ?? Number.MAX_SAFE_INTEGER;
  const orderB = b.order ?? Number.MAX_SAFE_INTEGER;
  if (orderA !== orderB) return orderA - orderB;
  if (a.date && b.date && a.date !== b.date) return a.date < b.date ? 1 : -1;
  if (a.date && !b.date) return -1;
  if (!a.date && b.date) return 1;
  return 0;
}

export type TestimonialQuery = {
  zone?: MediaZone | "all";
  list?: ResolvedTestimonial[];
  flags?: MediaFlags;
};

export function getVisibleTestimonials({
  zone = "all",
  list = getAllTestimonials(),
  flags = features,
}: TestimonialQuery = {}): ResolvedTestimonial[] {
  return list
    .filter((item) => isTestimonialVisible(item, flags))
    .filter((item) => zone === "all" || item.zone === zone)
    .sort(compareTestimonials);
}

export function getTestimonialForWork(
  zone: MediaZone,
  workSlug: string,
  options: Omit<TestimonialQuery, "zone"> = {},
): ResolvedTestimonial | undefined {
  return getVisibleTestimonials({ ...options, zone }).find((item) => item.workSlug === workSlug);
}

/** Event-type filter state for the testimonials page: ?event=<slug>, anything unknown is "all". */
export function parseTestimonialEvent(
  value: string | string[] | undefined,
  items: ResolvedTestimonial[],
): string {
  const single = Array.isArray(value) ? value[0] : value;
  return single && items.some((item) => slugifyEventType(t(item.eventType)) === single)
    ? single
    : "all";
}

export function filterTestimonials(
  items: ResolvedTestimonial[],
  query: { event: string; zone: MediaZone | "all" },
): ResolvedTestimonial[] {
  return items.filter((item) => {
    if (query.zone !== "all" && item.zone !== query.zone) return false;
    if (query.event !== "all" && slugifyEventType(t(item.eventType)) !== query.event) return false;
    return true;
  });
}
