import type { CaseStudyCardData } from "@/components/sections/CaseStudyCard";
import type { CaseStudy } from "@/content/case-studies/types";
import { ourWorks } from "@/content/main/ourworks";
import { t } from "@/lib/utils";
import { zoneHref, type HrefZone } from "@/lib/zoneHref";

/** Maps a case study to the props its card needs, including the ornamental fallback image. */
export function toCaseStudyCard(study: CaseStudy, zone: HrefZone = "main"): CaseStudyCardData {
  const first = study.images?.[0];
  return {
    href: zoneHref(zone, `/ourworks/${study.slug}`),
    title: t(study.title),
    eventType: t(study.eventType),
    summary: t(study.summary),
    sampleLabel: study.isSample ? t(ourWorks.sampleBadge) : undefined,
    readLabel: t(ourWorks.readStory),
    image: first ? { src: first.src, alt: t(first.alt) } : { src: undefined, alt: t(study.title) },
  };
}
