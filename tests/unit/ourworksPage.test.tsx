import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/ourworks", notFound: vi.fn() }));

afterEach(() => {
  vi.resetModules();
  vi.doUnmock("@/config/features");
});

async function renderPage(samples: boolean, zone?: string) {
  vi.doMock("@/config/features", () => ({
    features: {
      ENABLE_BLOG: true,
      SHOW_SAMPLE_CONTENT: samples,
      DIRECT_GA4: false,
      DIRECT_CLARITY: false,
    },
  }));
  const { default: OurWorksPage } = await import("@/app/(main)/ourworks/page");
  const element = await OurWorksPage({ searchParams: Promise.resolve(zone ? { zone } : {}) });
  return render(element);
}

describe("Our Works page", () => {
  it("shows Sample badges and the sample note while samples are visible", async () => {
    await renderPage(true);
    expect(screen.getAllByText("Sample")).toHaveLength(5);
    expect(
      screen.getByText(/These are sample entries that show how each celebration is presented/),
    ).toBeInTheDocument();
  });

  it("filters by zone", async () => {
    await renderPage(true, "weddings");
    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "Weddings" })).toHaveAttribute("aria-current", "page");
  });

  it("shows the empty state copy when the flag hides every sample", async () => {
    await renderPage(false);
    expect(
      screen.getByText("Our recent work is being added. Call or WhatsApp us to see examples."),
    ).toBeInTheDocument();
    expect(screen.queryByText("Sample")).not.toBeInTheDocument();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });
});
