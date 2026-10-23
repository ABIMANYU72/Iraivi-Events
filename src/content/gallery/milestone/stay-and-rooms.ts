import { defineGalleryService } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * Zone 2 gallery: stay-and-rooms. The photos and captions are the ones already public on the live
 * site (the Basic and Premium galleries); they stay where they are and are listed by path.
 * More photos dropped into public/images/gallery/milestone/stay-and-rooms/ follow these.
 */
export default defineGalleryService({
  zone: "milestone",
  service: "stay-and-rooms",
  items: [
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/13.webp",
      caption: en("Guest Room"),
      alt: en("Basic service ceremony: Guest Room"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/14.webp",
      caption: en("Clean Washroom"),
      alt: en("Basic service ceremony: Clean Washroom"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/15.webp",
      caption: en("Twin Bed Room"),
      alt: en("Basic service ceremony: Twin Bed Room"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/19.webp",
      caption: en("Premium Guest Room"),
      alt: en("Premium service ceremony: Premium Guest Room"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/20.webp",
      caption: en("Clean Washroom Facility"),
      alt: en("Premium service ceremony: Clean Washroom Facility"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/21.webp",
      caption: en("Twin Bed Room"),
      alt: en("Premium service ceremony: Twin Bed Room"),
      level: "Premium",
    },
  ],
  // These photos are already public on the live site
  consentGiven: true,
  isSample: false,
});
