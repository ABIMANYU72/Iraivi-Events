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
];

function paths(flags: { ENABLE_BLOG: boolean; SHOW_SAMPLE_CONTENT: boolean }) {
  return buildSitemap({ flags, caseStudies, posts: [post("p1")], base }).map((e) =>
    e.url.replace(base, ""),
  );
}

describe("buildSitemap()", () => {
  it("lists the Zone 1 routes, visible case studies and posts", () => {
    expect(paths({ ENABLE_BLOG: true, SHOW_SAMPLE_CONTENT: true })).toEqual([
      "/",
      "/services",
      "/ourworks",
      "/aboutus",
      "/contactus",
      "/faqs",
      "/ourworks/real",
      "/ourworks/sample",
      "/blog",
      "/blog/p1",
    ]);
  });

  it("never lists a case study without consent", () => {
    for (const SHOW_SAMPLE_CONTENT of [true, false]) {
      expect(paths({ ENABLE_BLOG: true, SHOW_SAMPLE_CONTENT })).not.toContain("/ourworks/private");
    }
  });

  it("omits samples when they are hidden", () => {
    const list = paths({ ENABLE_BLOG: true, SHOW_SAMPLE_CONTENT: false });
    expect(list).toContain("/ourworks/real");
    expect(list).not.toContain("/ourworks/sample");
  });

  it("omits the blog entirely when disabled", () => {
    const list = paths({ ENABLE_BLOG: false, SHOW_SAMPLE_CONTENT: true });
    expect(list.some((p) => p.startsWith("/blog"))).toBe(false);
  });

  it("does not list routes of zones that do not exist yet", () => {
    const list = paths({ ENABLE_BLOG: true, SHOW_SAMPLE_CONTENT: true });
    expect(list.some((p) => p.startsWith("/weddings") || p.startsWith("/60th"))).toBe(false);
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
