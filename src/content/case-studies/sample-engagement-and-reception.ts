import { en } from "@/lib/utils";
import type { CaseStudy } from "./types";

export const sampleEngagementAndReception: CaseStudy = {
  slug: "sample-engagement-and-reception",
  title: en("An engagement and reception, planned together"),
  zone: "weddings",
  eventType: en("Engagement and reception"),
  summary: en(
    "Two functions planned as one celebration, with a consistent look and a single point of contact.",
  ),
  challenge: en(
    "The family wanted both functions to feel connected and did not want to manage separate vendors for each.",
  ),
  arrangements: [
    en("Venue and stage design for both functions"),
    en("Decoration"),
    en("Catering coordination"),
    en("Photography and videography coordination"),
    en("Guest welcome"),
  ],
  outcome: en(
    "The family worked with one team for both functions and could focus on their guests.",
  ),
  isSample: true,
  consentGiven: true,
};
