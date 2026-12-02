import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { enquiryQueryHref } from "@/lib/enquiryQuery";
import { WeddingStageCards } from "@/components/weddings/WeddingStageCards";
import { WeddingsHero } from "@/components/weddings/WeddingsHero";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { weddingsFaqs } from "@/content/weddings/faqs";
import { weddingProcess, weddingServices, weddingStages } from "@/content/weddings/home";

vi.mock("next/navigation", () => ({ usePathname: () => "/weddings" }));

const heroProps = {
  eyebrow: "Weddings by Iraivi Events",
  title: "Title",
  subline: "Sub",
  highlights: ["A", "B", "C"],
};

describe("WeddingsHero image priority", () => {
  it("uses the arch fallback (no image) when there is no photo", () => {
    const { container } = render(<WeddingsHero {...heroProps} media={{ alt: "Hero photo" }} />);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByRole("img", { name: "Hero photo" })).toBeInTheDocument();
  });

  it("loads a real photo with priority (never lazy)", () => {
    const { container } = render(
      <WeddingsHero {...heroProps} media={{ src: "/images/hero.jpg", alt: "Hero photo" }} />,
    );
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img?.getAttribute("loading")).not.toBe("lazy");
  });
});

describe("WeddingStageCards", () => {
  const cards = weddingStages.map((s) => ({
    id: s.id,
    title: s.title.en,
    text: s.text.en,
    planHref: enquiryQueryHref("weddings", { event: s.id }),
    detailsHref: `/weddings/services#${s.id}`,
    media: { alt: s.title.en },
  }));

  it("renders three cards with Plan this and Details", () => {
    render(
      <WeddingStageCards
        heading="Every stage"
        subheading="Sub"
        planLabel="Plan this"
        detailsLabel="Details"
        cards={cards}
      />,
    );
    const plan = screen.getAllByRole("link", { name: "Plan this" });
    expect(plan.map((l) => l.getAttribute("href"))).toEqual([
      "/contactus?from=weddings&event=engagement#enquiry",
      "/contactus?from=weddings&event=wedding#enquiry",
      "/contactus?from=weddings&event=reception#enquiry",
    ]);
    const details = screen.getAllByRole("link", { name: /Details/ });
    expect(details.map((l) => l.getAttribute("href"))).toEqual([
      "/weddings/services#engagement",
      "/weddings/services#wedding",
      "/weddings/services#reception",
    ]);
    expect(details[1]?.textContent).toContain("Wedding");
  });

  it("hides when there are no cards", () => {
    const { container } = render(
      <WeddingStageCards heading="x" subheading="y" planLabel="p" detailsLabel="d" cards={[]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe("OtherServicesBlock", () => {
  it("renders the heading, text and link", () => {
    render(
      <OtherServicesBlock heading="Planning a 60th?" text="Text" buttonLabel="Visit" href="/x" />,
    );
    expect(screen.getByRole("heading", { name: "Planning a 60th?" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Visit" })).toHaveAttribute("href", "/x");
  });
});

describe("weddings home content", () => {
  it("has the exact stage, service and step copy", () => {
    expect(weddingStages.map((s) => s.title.en)).toEqual(["Engagement", "Wedding", "Reception"]);
    expect(weddingServices.map((s) => s.title.en)).toEqual([
      "Venue and hall",
      "Decoration and stage",
      "Catering coordination",
      "Photography and videography",
      "Guest welcome and stay",
      "On-the-day coordination",
    ]);
    expect(weddingProcess.steps.map((s) => s.title.en)).toEqual([
      "Tell us your plans",
      "We plan with you",
      "We coordinate",
      "Enjoy your day",
    ]);
  });

  it("has 17 FAQs, the first four featured", () => {
    expect(weddingsFaqs).toHaveLength(17);
    expect(weddingsFaqs.filter((f) => f.featured).map((f) => f.id)).toEqual([
      "q-how-to-start",
      "q-what-celebrations",
      "q-quote",
      "q-how-early",
    ]);
  });
});
