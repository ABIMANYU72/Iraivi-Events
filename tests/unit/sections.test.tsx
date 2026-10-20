import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TestimonialsStrip } from "@/components/sections/TestimonialsStrip";
import { WorksPreview } from "@/components/sections/WorksPreview";
import { ZoneCards } from "@/components/sections/ZoneCards";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { WhyUs } from "@/components/sections/WhyUs";
import { FaqTeaser } from "@/components/sections/FaqTeaser";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("content-dependent sections hide when empty", () => {
  it("TestimonialsStrip renders nothing and no empty heading", () => {
    const { container } = render(<TestimonialsStrip heading="Words from families" items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("TestimonialsStrip renders when entries exist", () => {
    render(
      <TestimonialsStrip
        heading="Words from families"
        items={[{ quote: "Lovely", author: "A family" }]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Words from families" })).toBeInTheDocument();
    expect(screen.getByText("Lovely")).toBeInTheDocument();
  });

  it("WorksPreview, ZoneCards, ProcessSteps, WhyUs and FaqTeaser render nothing without data", () => {
    const { container } = render(
      <>
        <WorksPreview heading="Recent" linkLabel="All" href="/ourworks" items={[]} />
        <ZoneCards id="z" heading="Zones" cards={[]} />
        <ProcessSteps heading="How we work" steps={[]} />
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
