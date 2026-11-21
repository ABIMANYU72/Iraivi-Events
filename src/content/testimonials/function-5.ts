import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "function-5",
  zone: "milestone",
  name: en("Function 5 couple"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "My parents are shy and did not want any big show, so I was nervous about whether we could still make it feel special. Somehow you kept it simple and made it beautiful at the same time. Amma, who hates being photographed, kept asking for 'one more picture' in the petal corner! She told me later, 'This is exactly what I wanted.' Nothing makes me happier.",
  ),
  order: 5,
  consentGiven: true,
  isSample: false,
});
