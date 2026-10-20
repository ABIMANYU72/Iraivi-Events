import { describe, expect, it } from "vitest";
import {
  BlogFrontmatterError,
  getAllPosts,
  getRelatedPosts,
  parsePost,
  selectPublished,
  type BlogPost,
} from "@/lib/blog";
import { buildArticleJsonLd } from "@/lib/jsonld/article";

const goodFrontmatter = `---
title: "A post"
description: "About a post"
date: "2026-10-02"
author: "Iraivi Events Team"
tags: ["planning"]
status: "confirmed"
---

Body text here.
`;

function post(overrides: Partial<BlogPost>): BlogPost {
  return {
    slug: "p",
    title: "T",
    description: "D",
    date: "2026-10-01",
    author: "A",
    tags: ["planning"],
    status: "confirmed",
    content: "x",
    readingMinutes: 1,
    ...overrides,
  };
}

describe("parsePost()", () => {
  it("parses valid frontmatter and computes slug and reading time", () => {
    const parsed = parsePost("a-post.mdx", goodFrontmatter);
    expect(parsed.slug).toBe("a-post");
    expect(parsed.title).toBe("A post");
    expect(parsed.tags).toEqual(["planning"]);
    expect(parsed.readingMinutes).toBe(1);
    expect(parsed.content).toContain("Body text here.");
  });

  it("fails with a readable message naming the file and fields", () => {
    const bad = goodFrontmatter
      .replace('title: "A post"\n', "")
      .replace("2026-10-02", "02/10/2026");
    expect(() => parsePost("bad.mdx", bad)).toThrowError(BlogFrontmatterError);
    try {
      parsePost("bad.mdx", bad);
    } catch (error) {
      const message = (error as Error).message;
      expect(message).toContain("bad.mdx");
      expect(message).toContain("title");
      expect(message).toContain("date");
    }
  });

  it("rejects an unknown status and empty tags", () => {
    expect(() => parsePost("s.mdx", goodFrontmatter.replace("confirmed", "published"))).toThrow(
      /status/,
    );
    expect(() => parsePost("t.mdx", goodFrontmatter.replace('["planning"]', "[]"))).toThrow(/tags/);
  });

  it("accepts an unquoted YAML date", () => {
    const parsed = parsePost("d.mdx", goodFrontmatter.replace('"2026-10-02"', "2026-10-02"));
    expect(parsed.date).toBe("2026-10-02");
  });
});

describe("selectPublished()", () => {
  it("keeps only confirmed posts, newest first", () => {
    const posts = [
      post({ slug: "old", date: "2026-01-01" }),
      post({ slug: "draft", status: "draft", date: "2026-12-01" }),
      post({ slug: "new", date: "2026-06-01" }),
    ];
    expect(selectPublished(posts).map((p) => p.slug)).toEqual(["new", "old"]);
  });
});

describe("getRelatedPosts()", () => {
  it("returns other posts sharing a tag, most shared first", () => {
    const current = post({ slug: "cur", tags: ["a", "b"] });
    const all = [
      current,
      post({ slug: "one", tags: ["a"], date: "2026-02-01" }),
      post({ slug: "two", tags: ["a", "b"], date: "2026-01-01" }),
      post({ slug: "none", tags: ["z"] }),
    ];
    expect(getRelatedPosts(current, all).map((p) => p.slug)).toEqual(["two", "one"]);
  });
});

describe("content/blog/main", () => {
  it("contains the four confirmed posts with valid metadata", () => {
    const posts = getAllPosts();
    expect(posts.map((p) => p.slug).sort()).toEqual([
      "celebrations-with-elders-comfort-checklist",
      "choosing-an-event-planner",
      "guests-travelling-from-other-cities",
      "milestone-wedding-planning-timeline",
    ]);
    for (const p of posts) {
      expect(p.author).toBe("Iraivi Events Team");
      expect(p.status).toBe("confirmed");
      expect(p.description.length).toBeGreaterThan(20);
    }
  });
});

describe("buildArticleJsonLd()", () => {
  it("maps post fields to schema.org Article", () => {
    const data = buildArticleJsonLd(post({ slug: "my-post", title: "Hello", tags: ["a", "b"] }));
    expect(data["@type"]).toBe("Article");
    expect(data.headline).toBe("Hello");
    expect(data.datePublished).toBe("2026-10-01");
    expect(data.url).toMatch(/\/blog\/my-post$/);
    expect(data.keywords).toBe("a, b");
  });
});
