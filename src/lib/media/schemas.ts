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

export const captionSchema = z.object({
  caption: localizedSchema,
  alt: localizedSchema.optional(),
});

export const albumSchema = z.object({
  slug: slugSchema,
  zone: zoneSchema,
  title: localizedSchema,
  eventType: localizedSchema,
  summary: localizedSchema,
  /** "YYYY-MM" */
  date: monthSchema.optional(),
  /** The case study (in the same zone) this album belongs to */
  workSlug: slugSchema.optional(),
  /** File name of the cover photo; defaults to the first photo */
  cover: fileNameSchema.optional(),
  /**
   * Public folder of the photos, relative to /public. Defaults to images/gallery/<zone>/<slug>.
   * Only needed when the photos already live somewhere else.
   */
  folder: z.string().optional(),
  /** Captions kept in the content file (merged over the folder's captions.json) */
  captions: z.record(z.string(), captionSchema).optional(),
  videos: z.array(videoSchema).default([]),
  /** Required: nothing is shown without the family's consent */
  consentGiven: z.boolean(),
  isSample: z.boolean(),
});
export type AlbumInput = z.input<typeof albumSchema>;
export type AlbumData = z.output<typeof albumSchema>;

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
export function defineAlbum(album: AlbumInput): AlbumInput {
  return album;
}
export function defineTestimonial(testimonial: TestimonialInput): TestimonialInput {
  return testimonial;
}

/** Folder (relative to /public) that holds an album's photos. */
export function albumFolder(album: Pick<AlbumData, "zone" | "slug" | "folder">): string {
  return (album.folder ?? `images/gallery/${album.zone}/${album.slug}`).replace(/^\/+|\/+$/g, "");
}
