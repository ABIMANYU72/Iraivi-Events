import { z } from "zod";
import { parseYoutube } from "@/lib/youtube";

/** `{ en, ta? }`, as in the rest of the site. Only `en` is filled for now. */
export const localizedSchema = z.object({
  en: z.string().min(1),
  ta: z.string().optional(),
});

export const zoneSchema = z.enum(["milestone", "weddings"]);
export type MediaZone = z.infer<typeof zoneSchema>;

const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "use lower-case words with dashes");
/** A file name inside a media folder, never a path */
const fileNameSchema = z
  .string()
  .regex(/^[^/\\]+\.(jpe?g|png|webp)$/i, "a file name such as cover.webp");
const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'use "YYYY-MM"');

/** A YouTube video: the link or ID is checked by the parser, which also decides portrait or landscape. */
export const videoSchema = z.object({
  id: z.string().min(1),
  title: localizedSchema,
  youtube: z.string().refine((value) => parseYoutube(value) !== null, {
    message: "not a YouTube link or 11-character ID",
  }),
  /** File name in public/images/video-covers/<zone>/ */
  cover: fileNameSchema.optional(),
  /** For example "2:35" or "1:02:10" */
  duration: z
    .string()
    .regex(/^\d{1,2}:[0-5]\d(?::[0-5]\d)?$/, 'use "m:ss" or "h:mm:ss"')
    .optional(),
});
export type VideoInput = z.infer<typeof videoSchema>;

/** "Basic" or "Premium" service level of a Zone 2 photo; shown as a small chip on the slide. */
export const levelSchema = z.enum(["Basic", "Premium"]);
export type GalleryLevel = z.infer<typeof levelSchema>;

/** A public path to a picture that already lives somewhere under /public, such as /images/... */
const publicSrcSchema = z
  .string()
  .regex(/^\/images\/[^?#]+\.(jpe?g|png|webp)$/i, "a public path such as /images/folder/01.webp")
  .refine((value) => !value.includes(".."), { message: 'no ".." in a path' });

/**
 * A photo of a gallery service: `file` names a picture in the service's folder
 * (public/images/gallery/<zone>/<service>/), `src` points at one that lives elsewhere. Exactly one
 * of the two. Photos dropped in the folder without an entry here are added after the listed ones.
 */
export const photoItemSchema = z
  .object({
    type: z.literal("photo"),
    file: fileNameSchema.optional(),
    src: publicSrcSchema.optional(),
    caption: localizedSchema,
    alt: localizedSchema.optional(),
    level: levelSchema.optional(),
  })
  .refine((photo) => Boolean(photo.file) !== Boolean(photo.src), {
    message: 'give exactly one of "file" and "src"',
  });

/** A YouTube video of a gallery service; same rules (and cover resolution) as every other video. */
export const videoItemSchema = videoSchema.extend({
  type: z.literal("video"),
  caption: localizedSchema.optional(),
});

export const galleryItemSchema = z.union([photoItemSchema, videoItemSchema]);
export type GalleryItemInput = z.input<typeof galleryItemSchema>;
export type PhotoItemInput = z.input<typeof photoItemSchema>;
export type VideoItemInput = z.input<typeof videoItemSchema>;

/** One service in the owner's list (src/content/gallery/services.ts), in display order. */
export const galleryServiceDefSchema = z.object({
  id: slugSchema,
  title: localizedSchema,
  summary: localizedSchema.optional(),
});
export type GalleryServiceDef = z.infer<typeof galleryServiceDefSchema>;

/** One content file per service and zone: src/content/gallery/<zone>/<service-id>.ts */
export const galleryServiceSchema = z.object({
  zone: zoneSchema,
  /** The id of the service in services.ts */
  service: slugSchema,
  /** Shown first, in this order; photos found in the folder follow, sorted by file name */
  items: z.array(galleryItemSchema).default([]),
  /** Required: nothing in this file is shown without the family's consent */
  consentGiven: z.boolean(),
  isSample: z.boolean(),
});
export type GalleryServiceInput = z.input<typeof galleryServiceSchema>;
export type GalleryServiceData = z.output<typeof galleryServiceSchema>;

export const testimonialSchema = z.object({
  id: slugSchema,
  zone: zoneSchema,
  name: localizedSchema,
  place: localizedSchema.optional(),
  eventType: localizedSchema,
  /** Short, shown on the card */
  quote: localizedSchema,
  /** Longer text behind "Read more" */
  story: localizedSchema.optional(),
  video: videoSchema.optional(),
  /** File name in public/images/testimonials/<zone>/ */
  photo: fileNameSchema.optional(),
  workSlug: slugSchema.optional(),
  date: monthSchema.optional(),
  /** Lower numbers come first; the rest follow newest first */
  order: z.number().int().optional(),
  consentGiven: z.boolean(),
  isSample: z.boolean(),
});
export type TestimonialInput = z.input<typeof testimonialSchema>;
export type TestimonialData = z.output<typeof testimonialSchema>;

/** Typed helpers for the content files. Validation happens in `npm run content:check` and on load. */
export function defineGalleryService(service: GalleryServiceInput): GalleryServiceInput {
  return service;
}
export function defineTestimonial(testimonial: TestimonialInput): TestimonialInput {
  return testimonial;
}

/** Folder (relative to /public) that holds a gallery service's own photos. */
export function serviceFolder(service: { zone: MediaZone; service: string }): string {
  return `images/gallery/${service.zone}/${service.service}`;
}
