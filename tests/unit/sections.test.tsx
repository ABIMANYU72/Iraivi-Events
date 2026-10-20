import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ZoneCards } from "@/components/sections/ZoneCards";
import { WhyUs } from "@/components/sections/WhyUs";
import { FaqTeaser } from "@/components/sections/FaqTeaser";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("content-dependent sections hide when empty", () => {
  it("ZoneCards, WhyUs and FaqTeaser render nothing without data", () => {
    const { container } = render(
      <>
        <ZoneCards id="z" heading="Zones" cards={[]} />
        <WhyUs heading="Why" items={[]} />
        <FaqTeaser heading="Common" linkLabel="All" href="/faqs" items={[]} />
      </>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe("ZoneCards", () => {
  it("renders each card with one link to its zone", () => {
    render(
      <ZoneCards
        id="z"
        heading="Two ways"
        cards={[
          { title: "A", text: "a", buttonLabel: "Go A", href: "/a" },
          { title: "B", text: "b", buttonLabel: "Go B", href: "/b" },
        ]}
      />,
    );
    expect(screen.getByRole("link", { name: "Go A" })).toHaveAttribute("href", "/a");
    expect(screen.getByRole("link", { name: "Go B" })).toHaveAttribute("href", "/b");
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });
});
