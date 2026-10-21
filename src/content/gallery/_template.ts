import { defineAlbum } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * Template for a gallery album. Copy this file to src/content/gallery/<slug>.ts, change
 * `export const albumTemplate` to `export default`, and fill it in. Files that start with "_" are
 * ignored. `npm run media:build` (also run before dev and build) lists your file automatically.
 *
 * The photos are not listed here. Put them in public/images/gallery/<zone>/<slug>/ (jpg, png or
 * webp). They show in natural file name order (2.webp before 10.webp). An optional captions.json in
 * the same folder maps a file name to { "caption": "...", "alt": "..." }.
 */
export const albumTemplate = defineAlbum({
  /** Lower-case words with dashes; also the last part of the album's address. Unique within a zone. */
  slug: "example-album",
  /** "milestone" (60th, 70th, 80th ceremonies) or "weddings" */
  zone: "milestone",
  title: en("Album title"),
  /** Shown on the card and used for the event-type filter */
  eventType: en("80th wedding (Sadabishekam)"),
  /** One or two sentences under the title */
  summary: en("A short description of the celebration."),
  /** Optional month, "YYYY-MM". Newest albums come first; albums with no date come last. */
  date: "2026-03",
  /** Optional: the case study (slug in src/content/case-studies, same zone) this album belongs to. */
  workSlug: "sample-80th-wedding-ceremony",
  /** Optional: file name of the cover photo. Defaults to the first photo. */
  cover: "01.webp",
  /** Optional: only when the photos live somewhere other than images/gallery/<zone>/<slug>. */
  // folder: "images/some/other/folder",
  /** Optional: captions kept here instead of captions.json (these win over captions.json). */
  // captions: { "01.webp": { caption: en("Pooja arrangement"), alt: en("The pooja arrangement") } },
  /**
   * Optional YouTube videos. `youtube` is the full link (watch, youtu.be, embed, shorts, live) or the
   * 11-character ID. A Shorts link is shown portrait (9:16); everything else is 16:9.
   * `cover` is optional: a file in public/images/video-covers/<zone>/. Without it, run
   * `npm run media:covers` to cache the YouTube thumbnail once.
   */
  videos: [
    // {
    //   id: "ceremony-highlights",
    //   title: en("Ceremony highlights"),
    //   youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    //   cover: "ceremony-highlights.webp",
    //   duration: "2:35",
    // },
  ],
  /** REQUIRED. Only true when the family agreed to be shown. Nothing with false is ever published. */
  consentGiven: false,
  /** true marks a placeholder. Samples show a "Sample" badge and hide when SHOW_SAMPLE_CONTENT is false. */
  isSample: false,
});
