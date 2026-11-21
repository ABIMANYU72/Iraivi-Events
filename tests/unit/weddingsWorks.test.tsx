import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CaseStudy } from "@/content/case-studies/types";
import { getWeddingsCaseStudies } from "@/lib/caseStudies";

class NotFoundError extends Error {}

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new NotFoundError("NEXT_NOT_FOUND");
  },
  usePathname: () => "/weddings/ourworks",
}));

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@/config/features");
  vi.unstubAllEnvs();
});

function mockSamples(show: boolean) {
  vi.doMock("@/config/features", () => ({
    features: {
      ENABLE_BLOG: true,
      ENABLE_TESTIMONIALS: true,
      SHOW_SAMPLE_CONTENT: show,
      DIRECT_GA4: false,
      DIRECT_CLARITY: false,
    },
  }));
}

describe("Zone 3 Celebrations page", () => {
  it("shows one card per celebration with a testimonial link to the matching card", async () => {
    mockSamples(true);
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    const { default: Page } = await import("@/app/weddings/ourworks/page");
    render(Page());
    expect(screen.getAllByRole("article")).toHaveLength(4);
    expect(screen.getByRole("heading", { level: 1, name: "Celebrations" })).toBeInTheDocument();
    const hrefs = screen.getAllByRole("link").map((l) => l.getAttribute("href"));
    for (let n = 1; n <= 4; n += 1) {
      expect(hrefs).toContain(`/weddings/testimonials#wedding-function-${n}`);
    }
  });

  it("only uses .webp pictures that exist", async () => {
    const { weddingCelebrations, getWeddingCelebrationImages } =
      await import("@/content/weddings/celebrations");
    const { existsSync } = await import("node:fs");
    const path = await import("node:path");
    for (const celebration of weddingCelebrations) {
      const images = getWeddingCelebrationImages(celebration.id);
      expect(images).toBeDefined();
      const sources = [images!.couple.src, ...images!.slides.map((slide) => slide.src)];
      expect(sources.length).toBeGreaterThan(5);
      for (const src of sources) {
        expect(src).toMatch(/\.webp$/);
        expect(existsSync(path.join(process.cwd(), "public", src))).toBe(true);
      }
    }
  });

  it("has a matching weddings testimonial for every celebration", async () => {
    const { weddingCelebrations } = await import("@/content/weddings/celebrations");
    const { testimonialInputs } = await import("@/content/testimonials/items.generated");
    for (const celebration of weddingCelebrations) {
      const found = testimonialInputs.find((item) => item.id === celebration.id);
      expect(found?.zone).toBe("weddings");
    }
  });
});

describe("Zone 3 case study detail pages", () => {
  it("generate a page for each visible sample, with the Sample badge", async () => {
    mockSamples(true);
    const mod = await import("@/app/weddings/ourworks/[slug]/page");
    expect(mod.generateStaticParams().map((p) => p.slug)).toEqual([
      "sample-family-wedding",
      "sample-traditional-wedding",
      "sample-engagement-and-reception",
    ]);
    render(await mod.default({ params: Promise.resolve({ slug: "sample-traditional-wedding" }) }));
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "A traditional wedding, arranged around both families' customs",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Sample")).toBeInTheDocument();
    expect(screen.getByText("Coordination with the families and priest")).toBeInTheDocument();
  });

  it("404 for hidden samples, other zones and unknown slugs", async () => {
    mockSamples(false);
    const mod = await import("@/app/weddings/ourworks/[slug]/page");
    expect(mod.generateStaticParams()).toEqual([]);
    for (const slug of [
      "sample-traditional-wedding",
      "sample-60th-wedding-ceremony",
      "does-not-exist",
    ]) {
      await expect(mod.default({ params: Promise.resolve({ slug }) })).rejects.toThrow(
        NotFoundError,
      );
    }
  });
});

describe("getWeddingsCaseStudies()", () => {
  const study = (overrides: Partial<CaseStudy>): CaseStudy => ({
    slug: "s",
    title: { en: "T" },
    zone: "weddings",
    eventType: { en: "E" },
    summary: { en: "S" },
    challenge: { en: "C" },
    arrangements: [],
    outcome: { en: "O" },
    isSample: false,
    consentGiven: true,
    ...overrides,
  });

  it("never returns entries without consent, whatever the sample flag", () => {
    const list = [
      study({ slug: "real" }),
      study({ slug: "private", consentGiven: false }),
      study({ slug: "sample", isSample: true }),
      study({ slug: "milestone", zone: "milestone" }),
    ];
    for (const SHOW_SAMPLE_CONTENT of [true, false]) {
      const slugs = getWeddingsCaseStudies({ list, flags: { SHOW_SAMPLE_CONTENT } }).map(
        (s) => s.slug,
      );
      expect(slugs).not.toContain("private");
      expect(slugs).not.toContain("milestone");
    }
    expect(
      getWeddingsCaseStudies({ list, flags: { SHOW_SAMPLE_CONTENT: false } }).map((s) => s.slug),
    ).toEqual(["real"]);
  });
});
