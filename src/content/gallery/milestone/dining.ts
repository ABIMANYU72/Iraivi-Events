import { defineGalleryService } from "@/lib/media/schemas";

/**
 * Zone 2 gallery: dining. The live site has captions for dining pictures (Dining Hall, Traditional
 * Lunch, Family Dining, South Indian Meals, Guest Dining, Family Meals, Family Lunch), but those
 * picture files are not in the project, so nothing is listed yet and the Dining section stays
 * hidden. Put the pictures in public/images/gallery/milestone/dining/ (with a captions.json) or
 * list them in `items` below, and the section appears.
 */
export default defineGalleryService({
  zone: "milestone",
  service: "dining",
  items: [],
  consentGiven: true,
  isSample: false,
});
