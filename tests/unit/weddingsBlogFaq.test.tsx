import { afterEach, describe, expect, it, vi } from "vitest";
import { weddingsFaqCategories, weddingsFaqs } from "@/content/weddings/faqs";
import { getAllPosts, parsePost } from "@/lib/blog";
import { buildArticleJsonLd } from "@/lib/jsonld/article";
import { buildFaqJsonLd } from "@/lib/jsonld/faq";
import timeline from "@/content/weddings/planning-timeline.json";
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

  it("contains the confirmed posts with valid metadata", () => {
    expect(posts.map((p) => p.slug).sort()).toEqual([
      "choosing-wedding-venue-checklist",
      "large-tamil-wedding-catering-300-to-1000-guests",
      "wedding-budget-tamil-nadu-how-to-set-and-keep",
      "wedding-day-schedule-run-sheet",
      "wedding-planner-mayiladuthurai-cost-how-to-choose",
      "wedding-planning-timeline-12-months",
    ]);
    for (const post of posts) {
      expect(post.status).toBe("confirmed");
      expect(["service", "menu", "venue", "runsheet", "budget", "roadmap"]).toContain(post.layout);
      expect(post.faqs?.length).toBeGreaterThanOrEqual(4);
      expect(post.faqs?.length).toBeLessThanOrEqual(6);
      expect((post.seoTitle ?? post.title).length).toBeLessThanOrEqual(65);
      expect(post.description.length).toBeLessThanOrEqual(155);
    }
  });

  it("keeps the three zones' blogs separate", () => {
    const sets = (["main", "milestone", "weddings"] as const).map((zone) =>
      getAllPosts(zone).map((p) => p.slug),
    );
    expect(sets.map((s) => s.length)).toEqual([0, 11, 6]);
    const all = sets.flat();
    expect(new Set(all).size).toBe(17);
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
  it("has 17 FAQs in four categories with unique ids", () => {
    expect(weddingsFaqs).toHaveLength(17);
    expect(new Set(weddingsFaqs.map((f) => f.id)).size).toBe(17);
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
      post.default({
        params: Promise.resolve({ slug: "wedding-planner-mayiladuthurai-cost-how-to-choose" }),
      }),
    ).rejects.toThrow(NotFoundError);
    const { getNavItems } = await import("@/config/navigation");
    expect(getNavItems("weddings").some((i) => i.label === "Blog")).toBe(false);
  });

  it("renders when on, with one param per post", async () => {
    mock(true);
    const index = await import("@/app/weddings/blog/page");
    expect(() => index.default()).not.toThrow();
    const post = await import("@/app/weddings/blog/[slug]/page");
    expect(post.generateStaticParams()).toHaveLength(6);
  });
});

describe("weddings blog order, byline and hub links", () => {
  const posts = getAllPosts("weddings");
  const HUB = "/weddings/blog/wedding-planner-mayiladuthurai-cost-how-to-choose";
  const bySlug = (slug: string) => posts.find((p) => p.slug === slug)!;
  const countLinks = (content: string, slug: string) =>
    content.split(`/weddings/blog/${slug}`).length - 1;

  it("lists the posts in the planned reading order", () => {
    const ordered = posts.slice().sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
    expect(ordered.map((p) => p.slug)).toEqual([
      "wedding-planner-mayiladuthurai-cost-how-to-choose",
      "choosing-wedding-venue-checklist",
      "wedding-planning-timeline-12-months",
      "wedding-budget-tamil-nadu-how-to-set-and-keep",
      "large-tamil-wedding-catering-300-to-1000-guests",
      "wedding-day-schedule-run-sheet",
    ]);
  });

  it("credits the named author on every post, as a Person in the structured data", () => {
    for (const post of posts) {
      expect(post.author).toBe("Thamihlarima Ila");
      expect(buildArticleJsonLd(post, "/weddings/blog").author["@type"]).toBe("Person");
    }
  });

  it("links every other post to the planner hub exactly once, and the hub back to each of them", () => {
    const hub = bySlug("wedding-planner-mayiladuthurai-cost-how-to-choose");
    for (const post of posts.filter((p) => p.slug !== hub.slug)) {
      const roadmapJson =
        post.slug === "wedding-planning-timeline-12-months" ? JSON.stringify(timeline) : "";
      const total = countLinks(post.content + roadmapJson, hub.slug);
      expect(total, `${post.slug} -> hub`).toBe(1);
      expect(post.content.indexOf(HUB), `${post.slug} hub link is near the top`).toBeLessThan(1800);
      expect(countLinks(hub.content, post.slug), `hub -> ${post.slug}`).toBe(1);
    }
  });
});
