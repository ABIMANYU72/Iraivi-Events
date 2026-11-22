import { en } from "@/lib/utils";
import type { CaseStudy } from "./types";

export const sample80thWeddingCeremony: CaseStudy = {
  slug: "sample-80th-wedding-ceremony",
  title: en("An 80th wedding ceremony with comfort at the centre"),
  zone: "milestone",
  eventType: en("80th wedding (Sathabhishekam)"),
  summary: en(
    "A family celebration for an 80th wedding anniversary, planned with rest, seating and timing designed for senior guests.",
  ),
  challenge: en(
    "The couple being honoured and many of the guests were elderly, so comfort and pacing mattered more than anything else.",
  ),
  arrangements: [
    en("Step-free access and reserved seating"),
    en("A quiet rest area"),
    en("Simple, easily digestible catering options"),
    en("Decoration and stage"),
    en("On-the-day coordination"),
  ],
  outcome: en(
    "The family could stay close to the elders throughout, and the day moved at a relaxed pace.",
  ),
  isSample: true,
  consentGiven: true,
};
