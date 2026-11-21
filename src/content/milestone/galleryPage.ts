import { en } from "@/lib/utils";

/** Zone 2 Gallery (/60th-wedding-thirukadaiyur/gallery): the services and their carousels. */
export const galleryPage = {
  seo: {
    title: "Ceremony Photos and Videos, Thirukadaiyur",
    description:
      "Photos and videos from the 60th, 70th and 80th wedding ceremonies arranged by Iraivi Events at Thirukadaiyur.",
  },
  intro: en("Photos and videos from the 60th, 70th and 80th wedding ceremonies we have arranged."),
  levelIntros: {
    basic: en("Seen in our Basic service ceremonies: pooja, procession, hall, rooms and meals."),
    premium: en(
      "Seen in our Premium service ceremonies: decoration, mandapam, homam, abhishekam, music and portraits.",
    ),
  },
  sections: {
    hero: "z2.gallery.hero",
    // nav and empty belong to the shared service-gallery component; the Zone 2 page no longer shows them
    nav: "z2.gallery.nav",
    service: "z2.gallery.service",
    empty: "z2.gallery.empty",
  },
} as const;

/** Zone 2 Testimonials (/60th-wedding-thirukadaiyur/testimonials). */
export const testimonialsPage = {
  seo: {
    title: "Family Testimonials, 60th, 70th & 80th Ceremonies",
    description:
      "Words from the families whose 60th, 70th and 80th wedding ceremonies were arranged by Iraivi Events at Thirukadaiyur.",
  },
  intro: en("Words from the families whose ceremonies we have arranged."),
  sections: {
    hero: "z2.testimonials.hero",
    filter: "z2.testimonials.filter",
    list: "z2.testimonials.list",
    empty: "z2.testimonials.empty",
  },
} as const;
