import { defineGalleryService } from "@/lib/media/schemas";

/**
 * Zone 3 gallery: decoration-and-stage. No photos or videos yet. Put pictures in
 * public/images/gallery/weddings/decoration-and-stage/ (with an optional captions.json) or list photos and
 * YouTube videos in `items` (see src/content/gallery/_template.ts). Set consentGiven to true only
 * when the family agreed to be shown; nothing with false is ever published.
 */
export default defineGalleryService({
  zone: "weddings",
  service: "decoration-and-stage",
  items: [],
  consentGiven: false,
  isSample: false,
});
