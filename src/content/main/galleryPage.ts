import { en } from "@/lib/utils";

/** Zone 1 Gallery (/gallery): albums from both zones, each linking to the zone that owns it. */
export const galleryPage = {
  seo: {
    title: "Gallery",
    description:
      "Photos and videos from the milestone wedding ceremonies and weddings planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
  },
  intro: en("Photos and videos from the celebrations we plan."),
  sections: {
    hero: "z1.gallery.hero",
    filter: "z1.gallery.filter",
    grid: "z1.gallery.grid",
    empty: "z1.gallery.empty",
  },
} as const;

/** Zone 1 has no album page of its own; this is only the shape the shared views read. */
export const testimonialsPage = {
  seo: {
    title: "Testimonials",
    description:
      "Words from the families who celebrated their milestone wedding ceremonies and weddings with Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
  },
  intro: en("Words from the families we have celebrated with."),
  sections: {
    hero: "z1.testimonials.hero",
    filter: "z1.testimonials.filter",
    list: "z1.testimonials.list",
    empty: "z1.testimonials.empty",
  },
} as const;
