import { describe, expect, it } from "vitest";
import type { BlogPost } from "@/lib/blog";
import type { CaseStudy } from "@/content/case-studies/types";
import { buildRobots } from "@/lib/robots";
import { buildSitemap } from "@/lib/sitemap";

function study(overrides: Partial<CaseStudy>): CaseStudy {
  return {
    slug: "s",
    title: { en: "T" },
    zone: "milestone",
    eventType: { en: "E" },
    summary: { en: "S" },
    challenge: { en: "C" },
    arrangements: [],
    outcome: { en: "O" },
    isSample: false,
    consentGiven: true,
    ...overrides,
  };
}

const post = (slug: string): BlogPost => ({
  slug,
  title: "T",
  description: "D",
  date: "2026-10-02",
  author: "A",
  tags: ["x"],
  status: "confirmed",
  content: "",
  readingMinutes: 1,
});

const base = "https://iraivievents.in";
const caseStudies = [
  study({ slug: "real" }),
  study({ slug: "sample", isSample: true }),
  study({ slug: "private", consentGiven: false }),
  study({ slug: "real-wedding", zone: "weddings" }),
];

type Flags = { ENABLE_BLOG: boolean; SHOW_SAMPLE_CONTENT: boolean };

function paths(flags: Flags, milestoneBlogEnabled = flags.ENABLE_BLOG) {
  return buildSitemap({
    flags,
    caseStudies,
    posts: [post("p1")],
    milestonePosts: [post("m1")],
    milestoneBlogEnabled,
    base,
  }).map((e) => e.url.replace(base, ""));
}

const on: Flags = { ENABLE_BLOG: true, SHOW_SAMPLE_CONTENT: true };

describe("buildSitemap(): Zone 1", () => {
  it("lists the Zone 1 routes, visible case studies and posts", () => {
    const list = paths(on);
    for (const route of [
      "/",
      "/services",
      "/ourworks",
      "/aboutus",
      "/contactus",
      "/faqs",
      "/privacy-policy",
      "/ourworks/real",
      "/ourworks/sample",
      "/ourworks/real-wedding",
      "/blog",
      "/blog/p1",
    ]) {
      expect(list).toContain(route);
    }
  });

  it("never lists a case study without consent", () => {
    for (const SHOW_SAMPLE_CONTENT of [true, false]) {
      const list = paths({ ENABLE_BLOG: true, SHOW_SAMPLE_CONTENT });
      expect(list).not.toContain("/ourworks/private");
      expect(list).not.toContain("/60th-wedding-thirukkadaiyur/ourworks/private");
    }
  });

  it("omits samples when they are hidden", () => {
    const list = paths({ ENABLE_BLOG: true, SHOW_SAMPLE_CONTENT: false });
    expect(list).toContain("/ourworks/real");
    expect(list).not.toContain("/ourworks/sample");
  });

  it("omits the Zone 1 blog entirely when disabled", () => {
    const list = paths({ ENABLE_BLOG: false, SHOW_SAMPLE_CONTENT: true });
    expect(list).not.toContain("/blog");
    expect(list).not.toContain("/blog/p1");
  });
});

describe("buildSitemap(): Zone 2", () => {
  const z = "/60th-wedding-thirukkadaiyur";

  it("lists the Zone 2 pages, real case studies and posts", () => {
    const list = paths(on);
    for (const route of [
      z,
      `${z}/services`,
      `${z}/ourworks`,
      `${z}/aboutus`,
      `${z}/contactus`,
      `${z}/faqs`,
      `${z}/blog`,
      `${z}/blog/m1`,
      `${z}/ourworks/real`,
    ]) {
      expect(list).toContain(route);
    }
  });

  it("lists only milestone, real case studies under the zone", () => {
    const list = paths(on);
    expect(list).not.toContain(`${z}/ourworks/sample`);
    expect(list).not.toContain(`${z}/ourworks/real-wedding`);
    expect(list).not.toContain(`${z}/ourworks/private`);
  });

  it("omits the Zone 2 blog when the zone or global flag is off", () => {
    expect(paths(on, false).some((p) => p.startsWith(`${z}/blog`))).toBe(false);
    const off = paths({ ENABLE_BLOG: false, SHOW_SAMPLE_CONTENT: true });
    expect(off.some((p) => p.startsWith(`${z}/blog`))).toBe(false);
  });

  it("has no duplicates and no routes of Zone 3, which does not exist yet", () => {
    const list = paths(on);
    expect(new Set(list).size).toBe(list.length);
    expect(list.some((p) => p.startsWith("/weddings"))).toBe(false);
  });

  it("uses the real posts on disk by default", () => {
    const list = buildSitemap({ base }).map((e) => e.url.replace(base, ""));
    expect(list).toContain(`${z}/blog/plan-60th-wedding-ceremony-thirukkadaiyur`);
    expect(list).toContain("/blog/choosing-an-event-planner");
  });
});

describe("buildRobots()", () => {
  it("disallows everything and omits the sitemap when not indexable", () => {
    const robots = buildRobots(false);
    expect(robots.rules).toEqual([{ userAgent: "*", disallow: "/" }]);
    expect(robots.sitemap).toBeUndefined();
  });

  it("allows crawling and references the sitemap when indexable", () => {
    const robots = buildRobots(true);
    expect(robots.rules).toEqual([{ userAgent: "*", allow: "/", disallow: ["/api/"] }]);
    expect(robots.sitemap).toMatch(/\/sitemap\.xml$/);
  });
});
