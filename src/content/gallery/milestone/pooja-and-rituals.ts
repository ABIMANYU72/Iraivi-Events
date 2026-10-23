import { defineGalleryService } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * Zone 2 gallery: pooja-and-rituals. The photos and captions are the ones already public on the live
 * site (the Basic and Premium galleries); they stay where they are and are listed by path.
 * More photos dropped into public/images/gallery/milestone/pooja-and-rituals/ follow these.
 */
export default defineGalleryService({
  zone: "milestone",
  service: "pooja-and-rituals",
  items: [
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/01.webp",
      caption: en("Pooja Arrangement"),
      alt: en("Basic service ceremony: Pooja Arrangement"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/02.webp",
      caption: en("Prasadam Setup"),
      alt: en("Basic service ceremony: Prasadam Setup"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/10.webp",
      caption: en("Ritual Ceremony"),
      alt: en("Basic service ceremony: Ritual Ceremony"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/11.webp",
      caption: en("Main Function"),
      alt: en("Basic service ceremony: Main Function"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/basic/12.webp",
      caption: en("Blessed Couple"),
      alt: en("Basic service ceremony: Blessed Couple"),
      level: "Basic",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/06.webp",
      caption: en("Temple Pooja Arrangement"),
      alt: en("Premium service ceremony: Temple Pooja Arrangement"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/09.webp",
      caption: en("Special Pooja Items"),
      alt: en("Premium service ceremony: Special Pooja Items"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/08.webp",
      caption: en("Homam Ceremony"),
      alt: en("Premium service ceremony: Homam Ceremony"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/13.webp",
      caption: en("Abhishekam Ceremony"),
      alt: en("Premium service ceremony: Abhishekam Ceremony"),
      level: "Premium",
    },
    {
      type: "photo",
      src: "/images/milestone/gallery/premium/14.webp",
      caption: en("Family Ritual Participation"),
      alt: en("Premium service ceremony: Family Ritual Participation"),
      level: "Premium",
    },
  ],
  // These photos are already public on the live site
  consentGiven: true,
  isSample: false,
});
