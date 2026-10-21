import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Migrated from the Zone 2 testimonials; the wording is unchanged. Already public on the live site. */
export default defineTestimonial({
  id: "subramaniam",
  zone: "milestone",
  name: en("Mr. Subramaniam & Mrs. Shankari"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "The arrangements were seamless and deeply respectful of our traditions. Our elders felt truly honored.",
  ),
  photo: "test3.webp",
  order: 3,
  consentGiven: true,
  isSample: false,
});
