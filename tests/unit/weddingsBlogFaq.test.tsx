import { afterEach, describe, expect, it, vi } from "vitest";
import { weddingsFaqCategories, weddingsFaqs } from "@/content/weddings/faqs";
import { getAllPosts, getPostBySlug, getRelatedPosts, parsePost } from "@/lib/blog";
import { buildArticleJsonLd } from "@/lib/jsonld/article";
import { buildFaqJsonLd } from "@/lib/jsonld/faq";
import { toPostCard } from "@/lib/postCards";

class NotFoundError extends Error {}

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new NotFoundError("NEXT_NOT_FOUND");
  },
  usePathname: () => "/weddings/blog",
}));

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@/config/features");
});

describe("weddings blog content", () => {
  const posts = getAllPosts("weddings");

  it("contains the four confirmed posts with valid metadata", () => {
    expect(posts.map((p) => p.slug).sort()).toEqual([
      "choosing-a-wedding-venue-checklist",
      "how-to-set-a-wedding-budget",
      "planning-the-wedding-day-schedule",
      "wedding-planning-timeline",
    ]);
    for (const post of posts) {
      expect(post.author).toBe("Iraivi Events Team");
      expect(post.status).toBe("confirmed");
      expect(post.tags).toContain("wedding");
    }
  });

  it("has the exact title and date of each post", () => {
    expect(getPostBySlug("wedding-planning-timeline", posts)?.title).toBe(
      "A Practical Wedding Planning Timeline for Families",
    );
    expect(getPostBySlug("planning-the-wedding-day-schedule", posts)?.date).toBe("2026-10-18");
  });

  it("keeps the three zones' blogs separate", () => {
    const sets = (["main", "milestone", "weddings"] as const).map((zone) =>
      getAllPosts(zone).map((p) => p.slug),
    );
    expect(sets.map((s) => s.length)).toEqual([4, 4, 4]);
    const all = sets.flat();
    expect(new Set(all).size).toBe(12);
  });

  it("finds related posts by shared tag within the zone", () => {
    const first = getPostBySlug("wedding-planning-timeline", posts)!;
    const related = getRelatedPosts(first, posts);
    expect(related.length).toBeGreaterThan(0);
    expect(related.every((p) => posts.includes(p) && p.slug !== first.slug)).toBe(true);
  });

  it("builds zone-prefixed links and Article data", () => {
    const post = posts[0]!;
    expect(toPostCard(post, "weddings").href).toBe(`/weddings/blog/${post.slug}`);
    const data = buildArticleJsonLd(post, "/weddings/blog");
    expect(data["@type"]).toBe("Article");
    expect(data.url).toMatch(new RegExp(`/weddings/blog/${post.slug}$`));
  });

  it("fails clearly on invalid frontmatter", () => {
    expect(() => parsePost("bad.mdx", '---\ntitle: "x"\ndate: "soon"\n---\nbody')).toThrow(
      /Invalid blog frontmatter in bad\.mdx[\s\S]*date/,
    );
  });
});

describe("weddings FAQs", () => {
  it("has 15 FAQs in four categories with unique ids", () => {
    expect(weddingsFaqs).toHaveLength(15);
    expect(new Set(weddingsFaqs.map((f) => f.id)).size).toBe(15);
    const categories = new Set(weddingsFaqCategories.map((c) => c.id));
    for (const faq of weddingsFaqs) expect(categories.has(faq.category)).toBe(true);
  });

  it("features exactly the first four", () => {
    expect(weddingsFaqs.filter((f) => f.featured)).toEqual(weddingsFaqs.slice(0, 4));
  });

  it("links the Milestone Weddings FAQ to the zone", () => {
    const faq = weddingsFaqs.find((f) => f.id === "q-milestone");
    expect(faq?.link?.zone).toBe("milestone");
  });

  it("FAQPage JSON-LD contains every FAQ", () => {
    const data = buildFaqJsonLd(weddingsFaqs);
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(weddingsFaqs.length);
    const names = data.mainEntity.map((q) => q.name);
    for (const faq of weddingsFaqs) expect(names).toContain(faq.question.en);
  });
});

describe("weddings blog gate", () => {
  function mock(enabled: boolean) {
    vi.doMock("@/config/features", () => ({
      features: {
        ENABLE_BLOG: enabled,
        SHOW_SAMPLE_CONTENT: true,
        DIRECT_GA4: false,
        DIRECT_CLARITY: false,
      },
    }));
  }

  it("is a 404 with no params when the blog is off, and the nav link is hidden", async () => {
    mock(false);
    const index = await import("@/app/weddings/blog/page");
    expect(() => index.default()).toThrow(NotFoundError);
    const post = await import("@/app/weddings/blog/[slug]/page");
    expect(post.generateStaticParams()).toEqual([]);
    await expect(
      post.default({ params: Promise.resolve({ slug: "wedding-planning-timeline" }) }),
    ).rejects.toThrow(NotFoundError);
    const { getNavItems } = await import("@/config/navigation");
    expect(getNavItems("weddings").some((i) => i.label === "Blog")).toBe(false);
  });

  it("renders when on, with one param per post", async () => {
    mock(true);
    const index = await import("@/app/weddings/blog/page");
    expect(() => index.default()).not.toThrow();
    const post = await import("@/app/weddings/blog/[slug]/page");
    expect(post.generateStaticParams()).toHaveLength(4);
  });
});
