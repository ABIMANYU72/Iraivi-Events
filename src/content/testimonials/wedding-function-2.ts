import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "wedding-function-2",
  zone: "weddings",
  name: en("Function 2 couple"),
  eventType: en("Engagement"),
  quote: en(
    "Appa kept saying he only wanted 'something simple,' and somehow you made simple look this magical. Those few minutes alone on the curtain walkway, before anyone arrived, are my favourite memory of the whole day. He is already asking when we can start planning the wedding with you. Looks like the decision is made!",
  ),
  order: 2,
  consentGiven: true,
  isSample: false,
});
