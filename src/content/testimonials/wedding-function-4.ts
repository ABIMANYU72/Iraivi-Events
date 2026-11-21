import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "wedding-function-4",
  zone: "weddings",
  name: en("Function 4 couple"),
  eventType: en("Church wedding"),
  quote: en(
    "We were worried about so many things, but from the moment you stepped in, we stopped worrying and just enjoyed it. Standing outside the church at dusk, with the sky turning that deep blue, felt like a scene from a movie. Even now, whenever we look at those photos, we get goosebumps. The petals, the family, the dinner that ran late into the night were all perfect.",
  ),
  order: 4,
  consentGiven: true,
  isSample: false,
});
