import { defineGalleryService } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * Zone 2 gallery: music-and-portraits. The photos and captions are the ones already public on the live
 * site (the Basic and Premium galleries); they stay where they are and are listed by path.
 * More photos dropped into public/images/gallery/milestone/music-and-portraits/ follow these.
 */
export default defineGalleryService({
  zone: "milestone",
  service: "music-and-portraits",
  items: [
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/15.webp",
      caption: en("Traditional Music Program"),
      alt: en("Premium service ceremony: Traditional Music Program"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/16.webp",
      caption: en("Family Group Photo"),
      alt: en("Premium service ceremony: Family Group Photo"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/17.webp",
      caption: en("Couple Portrait"),
      alt: en("Premium service ceremony: Couple Portrait"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/18.webp",
      caption: en("Family Portrait"),
      alt: en("Premium service ceremony: Family Portrait"),
      level: "Premium",
    },
  ],
  // These photos are already public on the live site
  consentGiven: true,
  isSample: false,
});
