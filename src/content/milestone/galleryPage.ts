import { en } from "@/lib/utils";

/** Zone 2 Gallery (/60th-wedding-thirukkadaiyur/gallery): the services and their carousels. */
export const galleryPage = {
  seo: {
    title: "Ceremony Photos and Videos, Thirukkadaiyur",
    description:
      "Photos and videos from the 60th, 70th and 80th wedding ceremonies arranged by Iraivi Events at Thirukkadaiyur.",
  },
  intro: en("Photos and videos from the 60th, 70th and 80th wedding ceremonies we have arranged."),
  sections: {
    hero: "z2.gallery.hero",
    nav: "z2.gallery.nav",
    service: "z2.gallery.service",
    empty: "z2.gallery.empty",
  },
} as const;

/** Zone 2 Testimonials (/60th-wedding-thirukkadaiyur/testimonials). */
export const testimonialsPage = {
  seo: {
    title: "Family Testimonials, 60th, 70th & 80th Ceremonies",
    description:
      "Words from the families whose 60th, 70th and 80th wedding ceremonies were arranged by Iraivi Events at Thirukkadaiyur.",
  },
  intro: en("Words from the families whose ceremonies we have arranged."),
  sections: {
    hero: "z2.testimonials.hero",
    filter: "z2.testimonials.filter",
    list: "z2.testimonials.list",
    empty: "z2.testimonials.empty",
  },
} as const;
