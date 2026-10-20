import { allCaseStudies } from "@/content/case-studies";
import type { CaseStudy, CaseStudyZone } from "@/content/case-studies/types";
import { features } from "@/config/features";

export type CaseStudyFlags = { SHOW_SAMPLE_CONTENT: boolean };

export type ZoneFilter = CaseStudyZone | "all";

/** A case study is shown only with client consent, and samples only while the flag is on. */
export function isCaseStudyVisible(study: CaseStudy, flags: CaseStudyFlags = features): boolean {
  if (!study.consentGiven) return false;
  if (study.isSample && !flags.SHOW_SAMPLE_CONTENT) return false;
  return true;
}

export function getVisibleCaseStudies(
  options: {
    zone?: ZoneFilter;
    list?: CaseStudy[];
    flags?: CaseStudyFlags;
  } = {},
): CaseStudy[] {
  const { zone = "all", list = allCaseStudies, flags = features } = options;
  return list
    .filter((study) => isCaseStudyVisible(study, flags))
    .filter((study) => zone === "all" || study.zone === zone);
}

export function getCaseStudyBySlug(
  slug: string,
  options: { list?: CaseStudy[]; flags?: CaseStudyFlags } = {},
): CaseStudy | undefined {
  return getVisibleCaseStudies(options).find((study) => study.slug === slug);
}

/** Reads the ?zone= query value; anything unknown means "all". */
export function parseZoneFilter(value: string | string[] | undefined): ZoneFilter {
  const single = Array.isArray(value) ? value[0] : value;
  return single === "milestone" || single === "weddings" ? single : "all";
}

/**
 * Real (non-sample) milestone case studies for Zone 2. The Zone 1 samples are placeholders for the
 * main site only, so they are never shown here.
 */
export function getMilestoneCaseStudies(
  options: { list?: CaseStudy[]; flags?: CaseStudyFlags } = {},
): CaseStudy[] {
  return getVisibleCaseStudies({ ...options, zone: "milestone" }).filter(
    (study) => !study.isSample,
  );
}

/** Case studies for Zone 3: zone "weddings", consent given, samples only while the flag allows. */
export function getWeddingsCaseStudies(
  options: { list?: CaseStudy[]; flags?: CaseStudyFlags } = {},
): CaseStudy[] {
  return getVisibleCaseStudies({ ...options, zone: "weddings" });
}
