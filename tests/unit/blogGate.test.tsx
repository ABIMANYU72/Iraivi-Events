import { afterEach, describe, expect, it, vi } from "vitest";

class NotFoundError extends Error {}

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new NotFoundError("NEXT_NOT_FOUND");
  },
  usePathname: () => "/blog",
}));

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@/config/features");
});

function mockFlag(enabled: boolean) {
  vi.doMock("@/config/features", () => ({
    features: {
      ENABLE_BLOG: enabled,
      SHOW_SAMPLE_CONTENT: true,
      DIRECT_GA4: false,
      DIRECT_CLARITY: false,
    },
  }));
}

describe("ENABLE_BLOG gate", () => {
  it("makes the blog index a 404 when disabled", async () => {
    mockFlag(false);
    const { default: BlogIndexPage } = await import("@/app/(main)/blog/page");
    expect(() => BlogIndexPage()).toThrow(NotFoundError);
  });

  it("makes post pages a 404 and generates no params when disabled", async () => {
    mockFlag(false);
    const page = await import("@/app/(main)/blog/[slug]/page");
    expect(page.generateStaticParams()).toEqual([]);
    await expect(
      page.default({ params: Promise.resolve({ slug: "choosing-an-event-planner" }) }),
    ).rejects.toThrow(NotFoundError);
  });

  it("renders when enabled; the main zone has no posts, so no post params", async () => {
    mockFlag(true);
    const index = await import("@/app/(main)/blog/page");
    expect(() => index.default()).not.toThrow();
    const page = await import("@/app/(main)/blog/[slug]/page");
    expect(page.generateStaticParams()).toHaveLength(0);
  });

  it("hides the Blog nav link when disabled", async () => {
    const { getNavItems } = await import("@/config/navigation");
    expect(getNavItems("main", { ENABLE_BLOG: false }).some((i) => i.href === "/blog")).toBe(false);
  });
});
