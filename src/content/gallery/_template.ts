import { defineGalleryService } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * Template for the photos and videos of one gallery service. Copy this file to
 * src/content/gallery/<zone>/<service-id>.ts (<zone> is "milestone" or "weddings"; <service-id> is
 * an id from src/content/gallery/services.ts), change `export const serviceTemplate` to
 * `export default`, and fill it in. Files that start with "_" are ignored. `npm run media:build`
 * (also run before dev and build) finds your file by itself.
 *
 * Photos can also simply be dropped into public/images/gallery/<zone>/<service-id>/ (jpg, png or
 * webp): they are shown after the items below, sorted by file name, with the caption from an
 * optional captions.json in the same folder ({ "01.webp": { "caption": "...", "alt": "..." } }).
 * A photo with no caption uses the service title.
 */
export const serviceTemplate = defineGalleryService({
  /** "milestone" (60th, 70th, 80th ceremonies) or "weddings" */
  zone: "milestone",
  /** The id of the service in src/content/gallery/services.ts */
  service: "hall-and-decoration",
  /** Shown first, in this order. Photos found in the folder follow them. */
  items: [
    // A photo from the service's folder: give its file name.
    // { type: "photo", file: "01.webp", caption: en("Welcome decoration"), alt: en("The welcome decoration at the hall entrance") },
    //
    // A photo that lives somewhere else under /public: give its path instead of `file`.
    // `level` is optional ("Basic" or "Premium") and shows as a small chip on the slide.
    // { type: "photo", src: "/images/milestone/gallery/premium/01.webp", caption: en("Welcome Decoration"), level: "Premium" },
    //
    // A YouTube video. `youtube` is the full link (watch, youtu.be, embed, shorts, live) or the
    // 11-character ID. A Shorts link is shown portrait (9:16); everything else is 16:9.
    // `cover` is optional: a file in public/images/video-covers/<zone>/. Without it, run
    // `npm run media:covers` to cache YouTube's thumbnail once. `caption` is optional (the title is used).
    // {
    //   type: "video",
    //   id: "ceremony-highlights",
    //   title: en("Ceremony highlights"),
    //   youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
    //   cover: "ceremony-highlights.webp",
    //   duration: "2:35",
    //   caption: en("The hall on the morning of the ceremony"),
    // },
    { type: "photo", file: "example.webp", caption: en("Example caption") },
  ],
  /** REQUIRED. Only true when the family agreed to be shown. Nothing with false is ever published. */
  consentGiven: false,
  /** true marks a placeholder. Samples show a "Sample" badge and hide when SHOW_SAMPLE_CONTENT is false. */
  isSample: false,
});
