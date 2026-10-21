import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Migrated from the Zone 2 testimonials; the wording is unchanged. Already public on the live site. */
export default defineTestimonial({
  id: "meghanathan",
  zone: "milestone",
  name: en("Mr. Meghanathan & Mrs. Banumathi"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "From rituals to hospitality, everything was managed beautifully. We could simply relax and enjoy the day.",
  ),
  photo: "test4.webp",
  order: 4,
  consentGiven: true,
  isSample: false,
});
