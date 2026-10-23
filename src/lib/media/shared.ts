import { features } from "@/config/features";
import { allCaseStudies } from "@/content/case-studies";
import type { CaseStudy } from "@/content/case-studies/types";
import { getMilestoneCaseStudies, getWeddingsCaseStudies } from "@/lib/caseStudies";
import { t, type LocalizedString } from "@/lib/utils";
import type { MediaZone } from "./schemas";

/** The flags the visibility rules read. */
export type MediaFlags = { SHOW_SAMPLE_CONTENT: boolean };

export type WorkState = "visible" | "hidden" | "missing";

/**
 * Looks up the case study a testimonial belongs to, in its own zone. "hidden" means it exists but
 * is not shown (no consent, a hidden sample); that only hides the button, it is not an error.
 * "missing" means no such case study at all, which `npm run content:check` reports.
 */
export function resolveWork(
  zone: MediaZone,
  workSlug: string,
  options: { caseStudies?: CaseStudy[]; flags?: MediaFlags } = {},
): { state: WorkState; study?: CaseStudy } {
  const { caseStudies = allCaseStudies, flags = features } = options;
  const exists = caseStudies.find((study) => study.zone === zone && study.slug === workSlug);
  if (!exists) return { state: "missing" };
  const shown = (zone === "milestone" ? getMilestoneCaseStudies : getWeddingsCaseStudies)({
    list: caseStudies,
    flags,
  }).find((study) => study.slug === workSlug);
  return shown ? { state: "visible", study: shown } : { state: "hidden" };
}

/** The visible case study of an item with a workSlug, or undefined (no button then). */
export function getVisibleWork(
  zone: MediaZone,
  workSlug: string | undefined,
  options: { caseStudies?: CaseStudy[]; flags?: MediaFlags } = {},
): CaseStudy | undefined {
  return workSlug ? resolveWork(zone, workSlug, options).study : undefined;
}

/** A URL-friendly id for an event type, for example "60th-70th-80th-wedding-ceremony". */
export function slugifyEventType(label: string): string {
  return label
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The event types present in a list, in first-seen order. */
export function eventTypeOptions(items: Array<{ eventType: LocalizedString }>): {
  slug: string;
  label: string;
}[] {
  const seen = new Map<string, string>();
  for (const item of items) {
    const label = t(item.eventType);
    const slug = slugifyEventType(label);
    if (!seen.has(slug)) seen.set(slug, label);
  }
  return Array.from(seen, ([slug, label]) => ({ slug, label }));
}
