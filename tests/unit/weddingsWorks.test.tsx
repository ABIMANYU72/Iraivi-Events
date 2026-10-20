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
      SHOW_SAMPLE_CONTENT: show,
      DIRECT_GA4: false,
      DIRECT_CLARITY: false,
    },
  }));
}

describe("Zone 3 Our Works page", () => {
  it("with samples visible: three cards, each with a Sample badge and the sample note", async () => {
    mockSamples(true);
    const { default: Page } = await import("@/app/weddings/ourworks/page");
    render(Page());
    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.getAllByText("Sample")).toHaveLength(3);
    expect(
      screen.getByText(/These are sample entries that show how each celebration is presented/),
    ).toBeInTheDocument();
    const hrefs = screen.getAllByRole("link").map((l) => l.getAttribute("href"));
    expect(hrefs).toContain("/weddings/ourworks/sample-traditional-wedding");
    expect(hrefs).toContain("/weddings/ourworks/sample-engagement-and-reception");
    expect(hrefs).toContain("/weddings/ourworks/sample-family-wedding");
    // No gallery photos yet, so no gallery block
    expect(screen.queryByText("Photo gallery")).not.toBeInTheDocument();
  });

  it("with samples hidden: shows the empty state and the page is noindex", async () => {
    mockSamples(false);
    vi.stubEnv("SITE_INDEXABLE", "true");
    const mod = await import("@/app/weddings/ourworks/page");
    render(mod.default());
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    expect(screen.queryByText("Sample")).not.toBeInTheDocument();
    expect(
      screen.getByText("Our recent work is being added. Call or WhatsApp us to see examples."),
    ).toBeInTheDocument();
    expect(mod.generateMetadata().robots).toEqual({ index: false, follow: false });
  });

  it("with samples visible and the site indexable: the page is indexable", async () => {
    mockSamples(true);
    vi.stubEnv("SITE_INDEXABLE", "true");
    const mod = await import("@/app/weddings/ourworks/page");
    expect(mod.generateMetadata().robots).toEqual({ index: true, follow: true });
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
