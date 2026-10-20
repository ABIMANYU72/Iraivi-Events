/** Zone 3 (Weddings) settings. Owner-editable flags live here. */
export const WEDDINGS_BASE = "/weddings";

export const weddings = {
  zone: "weddings",
  base: WEDDINGS_BASE,
  brandLine: "Weddings by Iraivi Events",
  showHours: false,
  pricing: {
    display: "on-request" as const,
    onRequestText: "Quote shared after we understand your plans",
  },
  /** Off: there are no testimonials, and Google does not show stars for a business's own reviews. */
  ENABLE_REVIEW_SCHEMA: false,
  // Sample case studies follow the global SHOW_SAMPLE_CONTENT flag in src/config/features.ts
  whatsappMessage: "Hello Iraivi Events, I would like to know about wedding planning.",
};
