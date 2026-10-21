import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Migrated from the Zone 2 testimonials; the wording is unchanged. Already public on the live site. */
export default defineTestimonial({
  id: "govidharajulu",
  zone: "milestone",
  name: en("Mr. & Mrs. Govidharajulu"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "The team arranged our Sadabishekam beautifully. Every detail was handled with respect and care, making our celebration truly special.",
  ),
  photo: "test1.webp",
  order: 1,
  consentGiven: true,
  isSample: false,
});
