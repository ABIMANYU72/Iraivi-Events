import { en } from "@/lib/utils";

/**
 * Words shared by the Gallery and Testimonials pages of every zone (the zone-specific titles,
 * intros and section IDs are in each zone's galleryPage.ts and testimonialsPage.ts).
 */
export const mediaCopy = {
  player: {
    play: en("Play video"),
    watchOnYoutube: en("Watch on YouTube"),
  },
  lightbox: {
    open: en("Open photo"),
    close: en("Close"),
    previous: en("Previous photo"),
    next: en("Next photo"),
  },
  sample: en("Sample"),
  call: en("Call Now"),
  whatsapp: en("WhatsApp us"),
} as const;

export const galleryCopy = {
  title: en("Gallery"),
  breadcrumbLabel: en("Breadcrumb"),
  /** Accessible name of the sticky in-page navigation */
  navLabel: en("Gallery services"),
  /** Zone 1's two groups: the heading, the nav label, the link to the zone's own page, the empty state */
  groups: {
    milestone: {
      title: en("Milestone Weddings (60th, 70th, 80th)"),
      navLabel: en("Milestone Weddings"),
      open: en("Open in Milestone Weddings"),
      empty: en(
        "Our Milestone Weddings gallery is being added. Call or WhatsApp us to see photos and videos.",
      ),
    },
    weddings: {
      title: en("Weddings"),
      navLabel: en("Weddings"),
      open: en("Open in Weddings"),
      empty: en(
        "Our Weddings gallery is being added. Call or WhatsApp us to see photos and videos.",
      ),
    },
  },
  carousel: {
    previous: en("Previous slide"),
    next: en("Next slide"),
    pause: en("Pause slideshow"),
    play: en("Play slideshow"),
    slideOf: en("{n} of {total}"),
    video: en("Video"),
  },
  caseStudy: {
    gallery: en("View the gallery"),
    testimonial: en("Read their testimonial"),
  },
  empty: en("Our gallery is being added. Call or WhatsApp us to see photos and videos."),
} as const;

export const testimonialPageCopy = {
  title: en("Testimonials"),
  filterLabel: en("Show one kind of celebration"),
  zoneLabel: en("Show one service"),
  all: en("All"),
  milestone: en("Milestone Weddings"),
  weddings: en("Weddings"),
  readMore: en("Read more"),
  readLess: en("Read less"),
  showMore: en("Show more"),
  viewExperience: en("View their experience"),
  quoteLabel: en("Testimonial from"),
  photoAlt: en("Photo of the family"),
  empty: en("Family stories will appear here soon."),
  noMatch: en("No testimonials match this filter."),
  listLabel: en("Family testimonials"),
} as const;
