import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "function-4",
  zone: "milestone",
  name: en("Function 4 couple"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "When my father saw the hanging flowers and glowing lamps over the stage in the evening, he said, 'This looks like the temple festival from my childhood.' That one sentence made everything worth it. We were so afraid we would run around all day, but you took care of everything, and we got to sit with our family and enjoy it. Thank you for turning a function into a memory.",
  ),
  order: 4,
  consentGiven: true,
  isSample: false,
});
