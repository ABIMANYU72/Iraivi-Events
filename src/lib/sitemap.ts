import type { MetadataRoute } from "next";
import { features } from "@/config/features";
import { MILESTONE_BASE } from "@/config/milestone";
import { WEDDINGS_BASE } from "@/config/weddings";
import { isBlogEnabled, isGalleryEnabled, isTestimonialsEnabled } from "@/config/navigation";
import { allCaseStudies } from "@/content/case-studies";
import type { CaseStudy } from "@/content/case-studies/types";
import {
  getMilestoneCaseStudies,
  getVisibleCaseStudies,
  getWeddingsCaseStudies,
} from "@/lib/caseStudies";
import { getAllPosts, type BlogPost } from "@/lib/blog";
import { getVisibleAlbums, type ResolvedAlbum } from "@/lib/media/albums";
import { getVisibleTestimonials, type ResolvedTestimonial } from "@/lib/media/testimonials";
import { absoluteUrl } from "@/lib/seo";

export type SitemapEntry = MetadataRoute.Sitemap[number];

/**
 * Gallery routes: the index (when there is at least one album) and every visible album. Albums
 * without consent, hidden samples and dev fixtures never appear. Nothing when the gallery is off.
 */
function galleryPaths(
  zone: "milestone" | "weddings" | "all",
  sources: SitemapSources,
  flags: NonNullable<SitemapSources["flags"]>,
): string[] {
  if (!isGalleryEnabled(flags)) return [];
  const albums = getVisibleAlbums({ zone, list: sources.albums, flags }).filter(
    (album) => !album.fixture,
  );
  if (albums.length === 0) return [];
  return ["/gallery", ...(zone === "all" ? [] : albums.map((album) => `/gallery/${album.slug}`))];
}

/** The Testimonials page, when there is at least one visible testimonial in scope. */
function testimonialsPaths(
  zone: "milestone" | "weddings" | "all",
  sources: SitemapSources,
  flags: NonNullable<SitemapSources["flags"]>,
): string[] {
  if (!isTestimonialsEnabled(flags)) return [];
  const items = getVisibleTestimonials({ zone, list: sources.testimonials, flags }).filter(
    (item) => !item.fixture,
  );
  return items.length > 0 ? ["/testimonials"] : [];
}

type SitemapSources = {
  flags?: {
    ENABLE_BLOG: boolean;
    SHOW_SAMPLE_CONTENT: boolean;
    ENABLE_GALLERY?: boolean;
    ENABLE_TESTIMONIALS?: boolean;
  };
  /** Albums and testimonials; default to the content files. Dev fixtures are always left out. */
  albums?: ResolvedAlbum[];
  testimonials?: ResolvedTestimonial[];
  caseStudies?: CaseStudy[];
  posts?: BlogPost[];
  /** Zone 2 posts; defaults to the posts on disk */
  milestonePosts?: BlogPost[];
  /** Zone 2 flag override for tests; defaults to config */
  milestoneBlogEnabled?: boolean;
  /** Zone 3 posts; defaults to the posts on disk */
  weddingsPosts?: BlogPost[];
  /** Zone 3 flag override for tests; defaults to config */
  weddingsBlogEnabled?: boolean;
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

const ZONE_STATIC_ROUTES = ["", "/services", "/ourworks", "/aboutus", "/contactus", "/faqs"];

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

  for (const path of [
    ...galleryPaths("all", sources, flags),
    ...testimonialsPaths("all", sources, flags),
  ]) {
    entries.push(entry(path));
  }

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

  const entries = ZONE_STATIC_ROUTES.map((path) => entry(path));

  const caseStudies = getMilestoneCaseStudies({
    list: sources.caseStudies ?? allCaseStudies,
    flags,
  });
  entries.push(...caseStudies.map((study) => entry(`/ourworks/${study.slug}`)));
  for (const path of [
    ...galleryPaths("milestone", sources, flags),
    ...testimonialsPaths("milestone", sources, flags),
  ]) {
    entries.push(entry(path));
  }

  const blogOn = sources.milestoneBlogEnabled ?? isBlogEnabled("milestone", flags);
  if (blogOn) {
    entries.push(entry("/blog"));
    const posts = sources.milestonePosts ?? getAllPosts("milestone");
    entries.push(...posts.map((post) => entry(`/blog/${post.slug}`, post.date)));
  }
  return entries;
}

/**
 * Zone 3 (Weddings): its pages, consented case studies (samples only while the flag allows) and
 * posts. The ourworks page is left out while it has nothing to show, because it is noindex then.
 */
export function buildWeddingsZoneEntries(sources: SitemapSources = {}): SitemapEntry[] {
  const flags = sources.flags ?? features;
  const toUrl = (path: string) => absoluteUrl(`${WEDDINGS_BASE}${path}`, sources.base);
  const entry = (path: string, lastModified?: string): SitemapEntry => ({
    url: toUrl(path),
    ...(lastModified ? { lastModified } : {}),
  });

  const caseStudies = getWeddingsCaseStudies({
    list: sources.caseStudies ?? allCaseStudies,
    flags,
  });
  const entries = ZONE_STATIC_ROUTES.filter(
    (path) => path !== "/ourworks" || caseStudies.length > 0,
  ).map((path) => entry(path));
  entries.push(...caseStudies.map((study) => entry(`/ourworks/${study.slug}`)));
  for (const path of [
    ...galleryPaths("weddings", sources, flags),
    ...testimonialsPaths("weddings", sources, flags),
  ]) {
    entries.push(entry(path));
  }

  const blogOn = sources.weddingsBlogEnabled ?? isBlogEnabled("weddings", flags);
  if (blogOn) {
    entries.push(entry("/blog"));
    const posts = sources.weddingsPosts ?? getAllPosts("weddings");
    entries.push(...posts.map((post) => entry(`/blog/${post.slug}`, post.date)));
  }
  return entries;
}

const ZONE_BUILDERS: Array<(sources?: SitemapSources) => SitemapEntry[]> = [
  buildMainZoneEntries,
  buildMilestoneZoneEntries,
  buildWeddingsZoneEntries,
];

export function buildSitemap(sources?: SitemapSources): SitemapEntry[] {
  return ZONE_BUILDERS.flatMap((build) => build(sources));
}
