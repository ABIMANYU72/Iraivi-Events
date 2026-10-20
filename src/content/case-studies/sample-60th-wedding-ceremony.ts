import { en } from "@/lib/utils";
import type { CaseStudy } from "./types";

export const sample60thWeddingCeremony: CaseStudy = {
  slug: "sample-60th-wedding-ceremony",
  title: en("A 60th wedding ceremony, planned around the family"),
  zone: "milestone",
  eventType: en("60th wedding"),
  summary: en(
    "A family celebration to honour parents on their 60th wedding anniversary, with a calm schedule and easy arrangements for elders.",
  ),
  challenge: en(
    "The family wanted a dignified ceremony with many relatives travelling in, and a pace that would be comfortable for the elders.",
  ),
  arrangements: [
    en("Venue and seating planned for easy access"),
    en("Decoration and stage"),
    en("Catering coordination"),
    en("Guest welcome and stay help"),
    en("Coordination with the family priest"),
  ],
  outcome: en(
    "The ceremony ran to the family's schedule and the elders were able to enjoy the day without rushing.",
  ),
  isSample: true,
  consentGiven: true,
};
