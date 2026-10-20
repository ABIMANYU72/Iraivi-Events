import type { CaseStudyCardData, CaseStudyScene } from "@/components/sections/CaseStudyCard";
import type { CaseStudy } from "@/content/case-studies/types";
import { ourWorks } from "@/content/main/ourworks";
import { getVisibleCaseStudies } from "@/lib/caseStudies";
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

const SCENES: CaseStudyScene[] = ["family", "mandapam", "table"];

/** Gives each card an illustration in turn (family blessing, mandapam, celebration table). */
export function withScenes(cards: CaseStudyCardData[]): CaseStudyCardData[] {
  return cards.map((card, index) => ({ ...card, scene: SCENES[index % SCENES.length] }));
}

/** The illustration for one case study, stable whichever filter or page it is shown on. */
export function sceneForSlug(slug: string): CaseStudyScene {
  const index = getVisibleCaseStudies().findIndex((study) => study.slug === slug);
  return SCENES[Math.max(0, index) % SCENES.length]!;
}
