import { en } from "@/lib/utils";

/** Zone 3 Gallery (/weddings/gallery) and its album pages. */
export const galleryPage = {
  seo: {
    title: "Wedding Photos and Videos",
    description:
      "Photos and videos from the weddings, engagements and receptions planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
    albumSuffix: "Photos and Videos",
  },
  intro: en("Moments from the weddings, engagements and receptions we have planned."),
  sections: {
    hero: "z3.gallery.hero",
    filter: "z3.gallery.filter",
    grid: "z3.gallery.grid",
    empty: "z3.gallery.empty",
    albumHeader: "z3.gallery.album-header",
    albumNav: "z3.gallery.album-nav",
    albumVideos: "z3.gallery.album-videos",
    albumPhotos: "z3.gallery.album-photos",
    albumPager: "z3.gallery.album-pager",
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
