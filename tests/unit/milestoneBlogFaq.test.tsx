import { afterEach, describe, expect, it, vi } from "vitest";
import { milestoneFaqCategories, milestoneFaqs } from "@/content/milestone/faqs";
import { getAllPosts, getPostBySlug, getRelatedPosts, parsePost } from "@/lib/blog";
import { buildArticleJsonLd } from "@/lib/jsonld/article";
import { buildFaqJsonLd } from "@/lib/jsonld/faq";
import { toPostCard } from "@/lib/postCards";

class NotFoundError extends Error {}

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new NotFoundError("NEXT_NOT_FOUND");
  },
  usePathname: () => "/60th-wedding-thirukadaiyur/blog",
}));

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@/config/features");
  vi.doUnmock("@/config/milestone");
});

describe("milestone blog content", () => {
  const posts = getAllPosts("milestone");

  it("contains the eleven confirmed guides with valid metadata", () => {
    expect(posts.map((p) => p.slug).sort()).toEqual([
      "60th-marriage-thirukadaiyur-nri-families",
      "60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide",
      "70th-marriage-thirukadaiyur-bheema-ratha-shanthi",
      "80th-marriage-thirukadaiyur-sathabhishekam",
      "shashtiabdapoorthi-vs-bheema-ratha-shanthi-vs-sathabhishekam",
      "thirukadaiyur-booking-timeline-how-early",
      "thirukadaiyur-ceremony-checklist",
      "thirukadaiyur-function-catering-20-50-100-guests",
      "thirukadaiyur-homams-explained-ayush-mrityunjaya-navagraha",
      "thirukadaiyur-temple-story-markandeya-yama",
      "where-to-stay-thirukadaiyur-family-function",
    ]);
    for (const post of posts) {
      expect(post.author).toBe("Iraivi Events Team");
      expect(post.status).toBe("confirmed");
      expect(post.tags.length).toBeGreaterThan(0);
    }
  });

  it("has the exact title and date of the first post", () => {
    const post = getPostBySlug("60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide", posts);
    expect(post?.title).toBe(
      "Complete Guide to 60th Marriage (Shashtiabdapoorthi) at Thirukadaiyur",
    );
    expect(post?.seoTitle).toBe("60th Marriage at Thirukadaiyur: Procedure, Cost & Guide");
    expect(post?.date).toBe("2026-11-12");
  });

  it("keeps the two zones' blogs separate", () => {
    const main = getAllPosts("main").map((p) => p.slug);
    const milestone = posts.map((p) => p.slug);
    expect(main).toHaveLength(0);
    expect(milestone.some((slug) => main.includes(slug))).toBe(false);
  });

  it("finds related posts by shared tag within the zone", () => {
    const first = getPostBySlug("60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide", posts);
    const related = getRelatedPosts(first!, posts);
    expect(related.every((p) => p.slug !== first!.slug)).toBe(true);
  });

  it("builds zone-prefixed links and Article data", () => {
    const post = posts[0]!;
    expect(toPostCard(post, "milestone").href).toBe(
      `/60th-wedding-thirukadaiyur/blog/${post.slug}`,
    );
    expect(toPostCard(post).href).toBe(`/blog/${post.slug}`);
    const data = buildArticleJsonLd(post, "/60th-wedding-thirukadaiyur/blog");
    expect(data["@type"]).toBe("Article");
    expect(data.url).toMatch(new RegExp(`/60th-wedding-thirukadaiyur/blog/${post.slug}$`));
  });

  it("still fails clearly on invalid frontmatter", () => {
    expect(() => parsePost("bad.mdx", "---\ntitle: x\n---\nbody")).toThrow(
      /Invalid blog frontmatter in bad\.mdx/,
    );
  });
});

describe("milestone FAQs", () => {
  it("has 18 FAQs in four categories with unique ids", () => {
    expect(milestoneFaqs).toHaveLength(18);
    expect(new Set(milestoneFaqs.map((f) => f.id)).size).toBe(18);
    const categories = new Set(milestoneFaqCategories.map((c) => c.id));
    for (const faq of milestoneFaqs) expect(categories.has(faq.category)).toBe(true);
  });

  it("marks exactly the first four as featured", () => {
    expect(milestoneFaqs.filter((f) => f.featured).map((f) => f.id)).toEqual([
      "q-how-to-start",
      "q-what-details",
      "q-cost-before",
      "q-other-city",
    ]);
    expect(milestoneFaqs.slice(0, 4).every((f) => f.featured)).toBe(true);
  });

  it("FAQPage JSON-LD contains every FAQ", () => {
    const data = buildFaqJsonLd(milestoneFaqs);
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(milestoneFaqs.length);
    const names = data.mainEntity.map((q) => q.name);
    for (const faq of milestoneFaqs) expect(names).toContain(faq.question.en);
    const options = data.mainEntity.find((q) => q.name === "What are the arrangement options?");
    expect(options?.acceptedAnswer.text).toContain("Oru Kaalam or Irandu Kaalam");
  });
});

describe("milestone blog gate", () => {
  function mock(globalBlog: boolean, zoneBlog: boolean) {
    vi.doMock("@/config/features", () => ({
      features: {
        ENABLE_BLOG: globalBlog,
        SHOW_SAMPLE_CONTENT: true,
        DIRECT_GA4: false,
        DIRECT_CLARITY: false,
      },
    }));
    vi.doMock("@/config/milestone", async (importOriginal) => {
      const original = await importOriginal<typeof import("@/config/milestone")>();
      return { ...original, milestone: { ...original.milestone, ENABLE_BLOG: zoneBlog } };
    });
  }

  it("is a 404 when the zone flag is off, with no static params", async () => {
    mock(true, false);
    const index = await import("@/app/60th-wedding-thirukadaiyur/blog/page");
    expect(() => index.default()).toThrow(NotFoundError);
    const post = await import("@/app/60th-wedding-thirukadaiyur/blog/[slug]/page");
    expect(post.generateStaticParams()).toEqual([]);
    await expect(
      post.default({
        params: Promise.resolve({ slug: "60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide" }),
      }),
    ).rejects.toThrow(NotFoundError);
  });

  it("is a 404 when the global flag is off", async () => {
    mock(false, true);
    const index = await import("@/app/60th-wedding-thirukadaiyur/blog/page");
    expect(() => index.default()).toThrow(NotFoundError);
    const { getNavItems } = await import("@/config/navigation");
    expect(getNavItems("milestone").some((i) => i.label === "Blog")).toBe(false);
  });

  it("renders when both flags are on, with one param per post", async () => {
    mock(true, true);
    const index = await import("@/app/60th-wedding-thirukadaiyur/blog/page");
    expect(() => index.default()).not.toThrow();
    const post = await import("@/app/60th-wedding-thirukadaiyur/blog/[slug]/page");
    expect(post.generateStaticParams()).toHaveLength(11);
    const { getNavItems } = await import("@/config/navigation");
    expect(getNavItems("milestone").some((i) => i.label === "Blog")).toBe(true);
  });
});
