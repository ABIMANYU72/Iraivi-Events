import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "wedding-function-1",
  zone: "weddings",
  name: en("Function 1 couple"),
  eventType: en("Wedding"),
  quote: en(
    "Honestly, I cried when I walked up to the stage and saw our little doodle turned into real flowers. We had scribbled that heart on a notebook page during the first call, never thinking it would actually happen! My cheeks hurt from smiling by the end of the night, and my mother-in-law still keeps asking for the stage photos.",
  ),
  order: 1,
  consentGiven: true,
  isSample: false,
});
