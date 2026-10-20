import type { MetadataRoute } from "next";
import { features } from "@/config/features";
import { MILESTONE_BASE } from "@/config/milestone";
import { isBlogEnabled } from "@/config/navigation";
import { allCaseStudies } from "@/content/case-studies";
import type { CaseStudy } from "@/content/case-studies/types";
import { getMilestoneCaseStudies, getVisibleCaseStudies } from "@/lib/caseStudies";
import { getAllPosts, type BlogPost } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

export type SitemapEntry = MetadataRoute.Sitemap[number];

type SitemapSources = {
  flags?: { ENABLE_BLOG: boolean; SHOW_SAMPLE_CONTENT: boolean };
  caseStudies?: CaseStudy[];
  posts?: BlogPost[];
  /** Zone 2 posts; defaults to the posts on disk */
  milestonePosts?: BlogPost[];
  /** Zone 2 flag override for tests; defaults to config */
  milestoneBlogEnabled?: boolean;
  base?: string;
};

const MAIN_STATIC_ROUTES = [
  "/",
  "/services",
  "/ourworks",
  "/aboutus",
  "/contactus",
  "/faqs",
  "/privacy-policy",
];

const MILESTONE_STATIC_ROUTES = ["", "/services", "/ourworks", "/aboutus", "/contactus", "/faqs"];

/**
 * Zone 1 entries. Zones 2 and 3 add their own builder to ZONE_BUILDERS when they exist, so the
 * sitemap only ever lists real routes.
 */
export function buildMainZoneEntries(sources: SitemapSources = {}): SitemapEntry[] {
  const flags = sources.flags ?? features;
  const toUrl = (path: string) => absoluteUrl(path, sources.base);
  const entry = (path: string, lastModified?: string): SitemapEntry => ({
    url: toUrl(path),
    ...(lastModified ? { lastModified } : {}),
  });

  const entries = MAIN_STATIC_ROUTES.map((path) => entry(path));

  // Hidden samples and cases without consent never appear (getVisibleCaseStudies enforces both)
  const caseStudies = getVisibleCaseStudies({
    list: sources.caseStudies ?? allCaseStudies,
    flags,
  });
  entries.push(...caseStudies.map((study) => entry(`/ourworks/${study.slug}`)));

  if (flags.ENABLE_BLOG) {
    entries.push(entry("/blog"));
    const posts = sources.posts ?? getAllPosts("main");
    entries.push(...posts.map((post) => entry(`/blog/${post.slug}`, post.date)));
  }
  return entries;
}

/** Zone 2 (Milestone Weddings): its pages, real (non-sample) case studies and posts. */
export function buildMilestoneZoneEntries(sources: SitemapSources = {}): SitemapEntry[] {
  const flags = sources.flags ?? features;
  const toUrl = (path: string) => absoluteUrl(`${MILESTONE_BASE}${path}`, sources.base);
  const entry = (path: string, lastModified?: string): SitemapEntry => ({
    url: toUrl(path),
    ...(lastModified ? { lastModified } : {}),
  });

  const entries = MILESTONE_STATIC_ROUTES.map((path) => entry(path));

  const caseStudies = getMilestoneCaseStudies({
    list: sources.caseStudies ?? allCaseStudies,
    flags,
  });
  entries.push(...caseStudies.map((study) => entry(`/ourworks/${study.slug}`)));

  const blogOn = sources.milestoneBlogEnabled ?? isBlogEnabled("milestone", flags);
  if (blogOn) {
    entries.push(entry("/blog"));
    const posts = sources.milestonePosts ?? getAllPosts("milestone");
    entries.push(...posts.map((post) => entry(`/blog/${post.slug}`, post.date)));
  }
  return entries;
}

const ZONE_BUILDERS: Array<(sources?: SitemapSources) => SitemapEntry[]> = [
  buildMainZoneEntries,
  buildMilestoneZoneEntries,
];

export function buildSitemap(sources?: SitemapSources): SitemapEntry[] {
  return ZONE_BUILDERS.flatMap((build) => build(sources));
}
