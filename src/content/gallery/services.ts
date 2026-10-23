import type { GalleryServiceDef, MediaZone } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * The services the Gallery is organised by, per zone, in the order they appear on the page. The
 * owner can rename, reorder, add or remove services here. A service with no visible photos or
 * videos is left out of the page, so it is safe to list one before its pictures exist.
 *
 * `id` is lower-case words with dashes. It is the page anchor (#<id>), the name of the photo folder
 * (public/images/gallery/<zone>/<id>/) and the name of the content file
 * (src/content/gallery/<zone>/<id>.ts). `summary` is optional: one short line under the title.
 */
export const galleryServices: Record<MediaZone, GalleryServiceDef[]> = {
  milestone: [
    { id: "hall-and-decoration", title: en("Hall and Decoration") },
    { id: "pooja-and-rituals", title: en("Pooja and Rituals") },
    { id: "procession-and-temple", title: en("Procession and Temple") },
    { id: "stay-and-rooms", title: en("Stay and Rooms") },
    { id: "dining", title: en("Dining") },
    { id: "music-and-portraits", title: en("Music and Family Portraits") },
  ],
  weddings: [
    { id: "venue-and-hall", title: en("Venue and Hall") },
    { id: "decoration-and-stage", title: en("Decoration and Stage") },
    { id: "catering", title: en("Catering") },
    { id: "photography-and-videography", title: en("Photography and Videography") },
    { id: "guest-welcome-and-stay", title: en("Guest Welcome and Stay") },
    { id: "on-the-day-coordination", title: en("On-the-day Coordination") },
  ],
};
