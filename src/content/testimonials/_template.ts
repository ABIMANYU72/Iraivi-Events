import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/**
 * Template for a testimonial. Copy this file to src/content/testimonials/<id>.ts, change
 * `export const testimonialTemplate` to `export default`, and fill it in. Files that start with "_"
 * are ignored. `npm run media:build` (also run before dev and build) lists your file automatically.
 */
export const testimonialTemplate = defineTestimonial({
  /** Lower-case words with dashes; unique across all testimonials. It is the card's #link. */
  id: "family-name",
  /** "milestone" or "weddings" */
  zone: "milestone",
  /** The family's name as they want it shown */
  name: en("Mr. & Mrs. Example"),
  /** Optional town or city */
  place: en("Mayiladuthurai"),
  eventType: en("80th wedding (Sathabhishekam)"),
  /** Short, shown on the card */
  quote: en("One or two sentences, in the words of the family."),
  /** Optional longer text behind "Read more" */
  story: en("The longer story, if the family shared one."),
  /** Optional YouTube video; see the album template for the fields */
  // video: { id: "family-video", title: en("The family speaks"), youtube: "XXXXXXXXXXX", duration: "1:20" },
  /** Optional: a file name in public/images/testimonials/<zone>/ */
  // photo: "family-name.webp",
  /** Optional: the case study (slug in src/content/case-studies, same zone) for "View their experience" */
  // workSlug: "sample-80th-wedding-ceremony",
  /** Optional month, "YYYY-MM" */
  // date: "2026-03",
  /** Optional: lower numbers come first; the rest follow newest first */
  // order: 1,
  /** REQUIRED. Only true when the family agreed to be shown. Nothing with false is ever published. */
  consentGiven: false,
  /** true marks a placeholder. Samples show a "Sample" badge and hide when SHOW_SAMPLE_CONTENT is false. */
  isSample: false,
});
