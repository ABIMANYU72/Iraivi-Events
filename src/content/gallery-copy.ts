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
  filters: {
    typeLabel: en("Show photos or videos"),
    eventLabel: en("Show one kind of celebration"),
    zoneLabel: en("Show one service"),
    all: en("All"),
    photos: en("Photos"),
    videos: en("Videos"),
    allEvents: en("All events"),
    milestone: en("Milestone Weddings"),
    weddings: en("Weddings"),
  },
  card: {
    photo: en("photo"),
    photos: en("photos"),
    video: en("video"),
    videos: en("videos"),
    project: en("Project"),
  },
  album: {
    breadcrumbLabel: en("Breadcrumb"),
    subnavLabel: en("On this page"),
    videosHeading: en("Videos"),
    photosHeading: en("Photos"),
    viewProject: en("View the project"),
    backToGallery: en("Back to gallery"),
    previous: en("Previous album"),
    next: en("Next album"),
    pagerLabel: en("More albums"),
  },
  caseStudy: {
    gallery: en("View the full gallery"),
    testimonial: en("Read their testimonial"),
  },
  empty: en("Our gallery is being added. Call or WhatsApp us to see photos and videos."),
  noMatch: en("No albums match these filters."),
  resetFilters: en("Show everything"),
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
