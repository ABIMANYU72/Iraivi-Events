import { defineGalleryService } from "@/lib/media/schemas";

/**
 * Zone 3 gallery: on-the-day-coordination. No photos or videos yet. Put pictures in
 * public/images/gallery/weddings/on-the-day-coordination/ (with an optional captions.json) or list photos and
 * YouTube videos in `items` (see src/content/gallery/_template.ts). Set consentGiven to true only
 * when the family agreed to be shown; nothing with false is ever published.
 */
export default defineGalleryService({
  zone: "weddings",
  service: "on-the-day-coordination",
  items: [],
  consentGiven: false,
  isSample: false,
});
