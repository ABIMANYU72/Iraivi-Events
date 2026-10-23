import { defineGalleryService } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * Zone 2 gallery: procession-and-temple. The photos and captions are the ones already public on the live
 * site (the Basic and Premium galleries); they stay where they are and are listed by path.
 * More photos dropped into public/images/gallery/milestone/procession-and-temple/ follow these.
 */
export default defineGalleryService({
  zone: "milestone",
  service: "procession-and-temple",
  items: [
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/04.webp",
      caption: en("Temple Gathering"),
      alt: en("Basic service ceremony: Temple Gathering"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/07.webp",
      caption: en("Elephant Blessing"),
      alt: en("Basic service ceremony: Elephant Blessing"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/08.webp",
      caption: en("Temple Procession"),
      alt: en("Basic service ceremony: Temple Procession"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/09.webp",
      caption: en("Family Procession Ceremony"),
      alt: en("Basic service ceremony: Family Procession Ceremony"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/10.webp",
      caption: en("Family Procession"),
      alt: en("Premium service ceremony: Family Procession"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/11.webp",
      caption: en("Group Blessings"),
      alt: en("Premium service ceremony: Group Blessings"),
      level: "Premium",
    },
  ],
  // These photos are already public on the live site
  consentGiven: true,
  isSample: false,
});
