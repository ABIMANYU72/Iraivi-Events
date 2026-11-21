import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "wedding-function-3",
  zone: "weddings",
  name: en("Function 3 couple"),
  eventType: en("Baby shower"),
  quote: en(
    "Our family can never agree on anything, but everyone agreed this was the prettiest function we have ever had. My grandmother sat in front of that golden backdrop like a queen and refused to get up for an hour. I walked into the teal and violet corner feeling nervous and walked out feeling like a celebrity. Our little one will hear about this day for years.",
  ),
  order: 3,
  consentGiven: true,
  isSample: false,
});
