import { en } from "@/lib/utils";

/** Zone 1 Gallery (/gallery): both zones galleries, grouped, with the same sections as their own pages. */
export const galleryPage = {
  seo: {
    title: "Gallery",
    description:
      "Photos and videos from the milestone wedding ceremonies and weddings planned by Iraivi Events in Mayiladuthurai and Thirukkadaiyur.",
  },
  intro: en("Photos and videos from the celebrations we plan, organised by service."),
  sections: {
    hero: "z1.gallery.hero",
    nav: "z1.gallery.nav",
    groupMilestone: "z1.gallery.group-milestone",
    groupWeddings: "z1.gallery.group-weddings",
    emptyMilestone: "z1.gallery.empty-milestone",
    emptyWeddings: "z1.gallery.empty-weddings",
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
