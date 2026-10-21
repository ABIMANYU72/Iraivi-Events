import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Migrated from the Zone 2 testimonials; the wording is unchanged. Already public on the live site. */
export default defineTestimonial({
  id: "velayutham",
  zone: "milestone",
  name: en("Mr. Velayutham & Mrs. Vanaja"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "Our family was deeply grateful to have such a heartfelt and well-organized function for our 80th. Everything was done with full tradition and reverence.",
  ),
  photo: "test2.webp",
  order: 2,
  consentGiven: true,
  isSample: false,
});
