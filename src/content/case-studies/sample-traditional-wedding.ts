import { en } from "@/lib/utils";
import type { CaseStudy } from "./types";

export const sampleTraditionalWedding: CaseStudy = {
  slug: "sample-traditional-wedding",
  title: en("A traditional wedding, arranged around both families' customs"),
  zone: "weddings",
  eventType: en("Wedding"),
  summary: en(
    "A wedding planned around the customs of both families, with a calm schedule and warm hospitality for guests.",
  ),
  challenge: en(
    "The two families had different customs and wanted a schedule that respected both.",
  ),
  arrangements: [
    en("Hall and seating arrangements"),
    en("Decoration and stage"),
    en("Catering coordination"),
    en("Guest welcome and stay help"),
    en("Coordination with the families and priest"),
    en("On-the-day coordination"),
  ],
  outcome: en(
    "Both families felt included, and the day ran to the priest's timings without rushing.",
  ),
  isSample: true,
  consentGiven: true,
};
