import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "function-1",
  zone: "milestone",
  name: en("Function 1 couple"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "Amma has been telling us for twenty years that she wanted to do a cow pooja, and I never knew how to make it happen. When the cow came and blessed them before the main ritual, Appa folded his hands and went completely silent, which never happens! I called you for a simple ceremony, and what we got was a morning my parents will talk about forever.",
  ),
  order: 1,
  consentGiven: true,
  isSample: false,
});
