import { sample60thWeddingCeremony } from "./sample-60th-wedding-ceremony";
import { sample80thWeddingCeremony } from "./sample-80th-wedding-ceremony";
import { sampleEngagementAndReception } from "./sample-engagement-and-reception";
import { sampleFamilyWedding } from "./sample-family-wedding";
import { sampleTraditionalWedding } from "./sample-traditional-wedding";
import type { CaseStudy } from "./types";

/** Register new case studies here (copy a sample file, set isSample: false). */
export const allCaseStudies: CaseStudy[] = [
  sample60thWeddingCeremony,
  sample80thWeddingCeremony,
  sampleFamilyWedding,
  sampleTraditionalWedding,
  sampleEngagementAndReception,
];

export type { CaseStudy, CaseStudyZone } from "./types";
