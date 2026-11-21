import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "function-2",
  zone: "milestone",
  name: en("Function 2 couple"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "I only said, 'Please make it warm and relaxed,' and you made my parents feel like a king and queen on that golden sofa. The grandchildren lined up for their turn like it was a royal court, and every one of them got a kiss on the cheek. Even at the end, they refused to leave Thatha and Patti's side. Best family function we have ever had.",
  ),
  order: 2,
  consentGiven: true,
  isSample: false,
});
