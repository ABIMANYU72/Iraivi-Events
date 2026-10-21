export const features = {
  ENABLE_BLOG: true,
  /** Gallery routes (/gallery in every zone). When false they return 404 and leave the footer and sitemap. */
  ENABLE_GALLERY: true,
  /** Testimonials routes (/testimonials in every zone). When false they return 404 and leave the footer and sitemap. */
  ENABLE_TESTIMONIALS: true,
  /** Sample case studies show with a "Sample" badge; set false to hide them. */
  SHOW_SAMPLE_CONTENT: true,
  /** GA4 and Clarity are configured inside GTM by default, to avoid double-counting. */
  DIRECT_GA4: false,
  DIRECT_CLARITY: false,
};
