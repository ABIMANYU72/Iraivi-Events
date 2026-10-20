import { en } from "@/lib/utils";
import type { CaseStudy } from "./types";

export const sampleFamilyWedding: CaseStudy = {
  slug: "sample-family-wedding",
  title: en("A family wedding, coordinated end to end"),
  zone: "weddings",
  eventType: en("Wedding"),
  summary: en(
    "A wedding for two families, with arrangements coordinated through a single point of contact.",
  ),
  challenge: en("Both families wanted one clear plan instead of managing many vendors separately."),
  arrangements: [
    en("Venue and hall arrangements"),
    en("Decoration and stage"),
    en("Catering coordination"),
    en("Photography coordination"),
    en("Guest welcome and accommodation help"),
  ],
  outcome: en("The families had one person to speak to and could focus on the celebration itself."),
  isSample: true,
  consentGiven: true,
};
