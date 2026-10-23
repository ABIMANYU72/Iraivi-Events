import { defineGalleryService } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * Zone 2 gallery: hall-and-decoration. The photos and captions are the ones already public on the live
 * site (the Basic and Premium galleries); they stay where they are and are listed by path.
 * More photos dropped into public/images/gallery/milestone/hall-and-decoration/ follow these.
 */
export default defineGalleryService({
  zone: "milestone",
  service: "hall-and-decoration",
  // These captions exist on the live site, but their picture files are not in the project
  // yet, so they are not listed: Main Deity Decoration (Premium 07).
  // Add the pictures to public/images/gallery/milestone/hall-and-decoration/ and they appear.
  items: [
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/03.webp",
      caption: en("Altar Decoration"),
      alt: en("Basic service ceremony: Altar Decoration"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/05.webp",
      caption: en("Function Hall"),
      alt: en("Basic service ceremony: Function Hall"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/06.webp",
      caption: en("Seating Arrangement"),
      alt: en("Basic service ceremony: Seating Arrangement"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/01.webp",
      caption: en("Welcome Decoration"),
      alt: en("Premium service ceremony: Welcome Decoration"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/02.webp",
      caption: en("Lighted Entrance Path"),
      alt: en("Premium service ceremony: Lighted Entrance Path"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/03.webp",
      caption: en("Grand Mandapam Setup"),
      alt: en("Premium service ceremony: Grand Mandapam Setup"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/04.webp",
      caption: en("Seating Area"),
      alt: en("Premium service ceremony: Seating Area"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/05.webp",
      caption: en("Decorated Function Hall"),
      alt: en("Premium service ceremony: Decorated Function Hall"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/12.webp",
      caption: en("Setup Area"),
      alt: en("Premium service ceremony: Setup Area"),
      level: "Premium",
    },
  ],
  // These photos are already public on the live site
  consentGiven: true,
  isSample: false,
});
