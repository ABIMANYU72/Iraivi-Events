import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/ourworks", notFound: vi.fn() }));

afterEach(() => {
  vi.resetModules();
});

async function renderPage(zone?: string) {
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
  const { default: OurWorksPage } = await import("@/app/(main)/ourworks/page");
  const element = await OurWorksPage({ searchParams: Promise.resolve(zone ? { zone } : {}) });
  return render(element);
}

describe("Celebrations page on the main site", () => {
  it("lists every Milestone and Weddings celebration, each linking to its testimonial", async () => {
    await renderPage();
    expect(screen.getAllByRole("article")).toHaveLength(9);
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(hrefs).toContain("/testimonials#function-5");
    expect(hrefs).toContain("/testimonials#wedding-function-4");
  });

  it("filters by site", async () => {
    await renderPage("weddings");
    expect(screen.getAllByRole("article")).toHaveLength(4);
    expect(screen.getByRole("link", { name: "Weddings" })).toHaveAttribute("aria-current", "page");
  });
});
