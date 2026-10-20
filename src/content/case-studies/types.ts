import type { LocalizedString } from "@/lib/utils";

export type CaseStudyZone = "milestone" | "weddings";

export type CaseStudyImage = { src: string; alt: LocalizedString };

export type CaseStudy = {
  slug: string;
  title: LocalizedString;
  zone: CaseStudyZone;
  eventType: LocalizedString;
  summary: LocalizedString;
  challenge: LocalizedString;
  arrangements: LocalizedString[];
  outcome: LocalizedString;
  images?: CaseStudyImage[];
  /** Sample entries show a "Sample" badge and are hidden when SHOW_SAMPLE_CONTENT is false. */
  isSample: boolean;
  /** Entries without client consent are never rendered or listed in the sitemap. */
  consentGiven: boolean;
};
