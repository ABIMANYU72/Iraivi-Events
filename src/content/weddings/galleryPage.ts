import { en } from "@/lib/utils";

/** Zone 3 Gallery (/weddings/gallery): the services and their carousels. */
export const galleryPage = {
  seo: {
    title: "Wedding Photos and Videos",
    description:
      "Photos and videos from the weddings, engagements and receptions planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
  },
  intro: en("Photos and videos from the weddings, engagements and receptions we have planned."),
  sections: {
    hero: "z3.gallery.hero",
    nav: "z3.gallery.nav",
    service: "z3.gallery.service",
    empty: "z3.gallery.empty",
  },
} as const;

/** Zone 3 Testimonials (/weddings/testimonials). */
export const testimonialsPage = {
  seo: {
    title: "Wedding Testimonials",
    description:
      "Words from the families whose weddings, engagements and receptions were planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
  },
  intro: en("Words from the families whose weddings we have planned."),
  sections: {
    hero: "z3.testimonials.hero",
    filter: "z3.testimonials.filter",
    list: "z3.testimonials.list",
    empty: "z3.testimonials.empty",
  },
} as const;
