import { defineTestimonial } from "@/lib/media/schemas";
import { en } from "@/lib/utils";

/** Name is still a placeholder: replace it with the family's name when confirmed. */
export default defineTestimonial({
  id: "function-3",
  zone: "milestone",
  name: en("Function 3 couple"),
  eventType: en("60th, 70th & 80th wedding ceremony"),
  quote: en(
    "We live in three different cities, and organising a function from so far away felt impossible. You handled the stay, the meals and the pooja so smoothly that all we had to do was show up and be there for Amma and Appa. That photo in front of the gopuram, with all three generations together, is now framed in the hall at home. Our parents keep pointing at it and smiling.",
  ),
  order: 3,
  consentGiven: true,
  isSample: false,
});
