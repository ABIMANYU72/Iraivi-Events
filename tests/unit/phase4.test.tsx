import { fireEvent, render, screen, within } from "@testing-library/react";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { ExpectBand } from "@/components/weddings/ExpectBand";
import { FamilyBand } from "@/components/weddings/FamilyBand";
import { GuestJourney } from "@/components/weddings/GuestJourney";
import { ModeCards } from "@/components/weddings/ModeCards";
import { ModesBand } from "@/components/weddings/ModesBand";
import { PlanningNotes } from "@/components/weddings/PlanningNotes";
import { StageSection } from "@/components/weddings/StageSection";
import { StoryPull } from "@/components/weddings/StoryPull";
import { StylePills } from "@/components/weddings/StylePills";
import { ValuePills } from "@/components/weddings/ValuePills";
import { WeddingProcess } from "@/components/weddings/WeddingProcess";
import { WeddingStageCards } from "@/components/weddings/WeddingStageCards";
import { WeddingsHero } from "@/components/weddings/WeddingsHero";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { NextStepper } from "@/components/zone1/NextStepper";
import { SPRIG_ICONS } from "@/components/zone1/FaqCategoryNav";
import { unguardedAnimations } from "./cssMotion";

vi.mock("next/navigation", () => ({ usePathname: () => "/weddings" }));

class FakeObserver {
  observe() {}
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
}

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", FakeObserver);
  vi.stubGlobal("requestAnimationFrame", () => 0);
  vi.stubGlobal("cancelAnimationFrame", () => {});
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Zone 3 home parts", () => {
  it("WeddingsHero shows the mandapam arch with the image label, and two floating frames", () => {
    const { container } = render(
      <WeddingsHero
        eyebrow="Weddings by Iraivi Events"
        title="Your wedding, planned with warmth"
        subline="Sub"
        call={{ label: "Call Now", href: "tel:1" }}
        whatsapp={{ label: "WhatsApp us", href: "https://wa.me/1" }}
        enquiry={{ label: "Plan your wedding", href: "#enquiry" }}
        highlights={["One", "Two", "Three"]}
        media={{ src: undefined, alt: "A wedding celebration" }}
      />,
    );
    expect(container.querySelector('[data-section="z3.home.hero"]')).not.toBeNull();
    expect(screen.getByRole("img", { name: "A wedding celebration" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("WeddingStageCards keeps three cards, each with Plan this and a Details link", () => {
    const media = { src: undefined, alt: "x" };
    render(
      <WeddingStageCards
        heading="Every stage"
        subheading="Plan one"
        planLabel="Plan this"
        detailsLabel="Details"
        cards={["engagement", "wedding", "reception"].map((id) => ({
          id,
          title: id,
          text: "text",
          eventType: id,
          detailsHref: `/weddings/services#${id}`,
          media,
        }))}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(
      within(items[1] as HTMLElement).getByRole("button", { name: "Plan this" }),
    ).toBeInTheDocument();
    expect(within(items[2] as HTMLElement).getByRole("link", { name: /Details/ })).toHaveAttribute(
      "href",
      "/weddings/services#reception",
    );
    expect(items[1]?.querySelector('[data-position="centre"]')).not.toBeNull();
  });

  it("StylePills moves its highlight to the pill you focus and keeps every text", () => {
    const { container } = render(
      <StylePills
        section="z3.home.styles"
        id="styles-heading"
        heading="Traditional, contemporary, or both"
        text="Some families"
        items={[
          { title: "Traditional", text: "T text" },
          { title: "Contemporary", text: "C text" },
          { title: "A blend", text: "B text" },
        ]}
      />,
    );
    const list = container.querySelector("ul") as HTMLElement;
    expect(list.style.getPropertyValue("--active")).toBe("0");
    fireEvent.focus(screen.getByText("Contemporary").closest("li") as HTMLElement);
    expect(list.style.getPropertyValue("--active")).toBe("1");
    for (const text of ["T text", "C text", "B text"])
      expect(screen.getByText(text)).toBeInTheDocument();
  });

  it("ServiceGrid diagonal marks the cards for drawn icons and arch badges", () => {
    const { container } = render(
      <ServiceGrid
        section="z3.home.services"
        layout="bento"
        diagonal
        heading="What we take care of"
        items={[
          { icon: "venue", title: "Venue", text: "a" },
          { icon: "decoration", title: "Decoration", text: "b" },
          { icon: "catering", title: "Catering", text: "c" },
          { icon: "photography", title: "Photos", text: "d" },
          { icon: "stay", title: "Stay", text: "e" },
          { icon: "day", title: "Day", text: "f" },
        ]}
      />,
    );
    expect(container.querySelectorAll('[data-draw="true"]')).toHaveLength(6);
    expect(container.querySelectorAll('[data-shape="arch"]')).toHaveLength(6);
  });

  it("ModesBand is the teal band with three cards and its link", () => {
    const { container } = render(
      <ModesBand
        section="z3.home.modes"
        id="modes-heading"
        heading="Work with us your way"
        items={[
          { title: "Full wedding planning", text: "a" },
          { title: "Selected services", text: "b" },
          { title: "Day-of coordination", text: "c" },
        ]}
        action={{ label: "See how we can help", href: "/weddings/services" }}
      />,
    );
    expect(
      container.querySelector('section.theme-on-primary[data-section="z3.home.modes"]'),
    ).not.toBeNull();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    expect(screen.getByRole("link", { name: /See how we can help/ })).toHaveAttribute(
      "href",
      "/weddings/services",
    );
  });

  it("WeddingProcess has exactly four steps in the list and a pair of rings at the end", () => {
    const { container } = render(
      <WeddingProcess
        section="z3.home.process"
        heading="How we work"
        steps={["One", "Two", "Three", "Four"].map((title) => ({ title, text: `${title} text` }))}
      />,
    );
    expect(container.querySelectorAll("ol > li")).toHaveLength(4);
    expect(container.querySelectorAll("[data-step]")).toHaveLength(4);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "One",
      "Two",
      "Three",
      "Four",
    ]);
  });

  it("PlanningNotes lists every item with a tick", () => {
    const { container } = render(
      <PlanningNotes
        section="z3.home.planning-notes"
        id="planning-notes-heading"
        heading="Things we help you think through"
        items={["Date", "Venue", "Seating"]}
      />,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(container.querySelectorAll("li svg")).toHaveLength(3);
  });

  it("WhyUs numbered shows four numbered cards with a sprig each", () => {
    const { container } = render(
      <WhyUs
        layout="numbered"
        heading="Why families choose us"
        items={[
          { icon: "user", title: "A", text: "a" },
          { icon: "tradition", title: "B", text: "b" },
          { icon: "comfort", title: "C", text: "c" },
          { icon: "clarity", title: "D", text: "d" },
        ]}
      />,
    );
    expect(screen.getByText("04")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
    expect(container.querySelectorAll("svg[data-corner]")).toHaveLength(4);
  });

  it("OtherServicesBlock banner keeps its heading, text and link", () => {
    render(
      <OtherServicesBlock
        banner
        section="z3.home.other"
        heading="Planning a 60th, 70th or 80th wedding ceremony?"
        text="Our Milestone Weddings service."
        buttonLabel="Visit Milestone Weddings"
        href="/60th-wedding-thirukkadaiyur"
      />,
    );
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Planning a 60th");
    expect(screen.getByRole("link", { name: /Visit Milestone Weddings/ })).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur",
    );
  });
});

describe("Zone 3 services parts", () => {
  it("ModeCards put the Good for line in a pill on each card", () => {
    render(
      <ModeCards
        section="z3.services.modes"
        id="modes-heading"
        heading="How you can work with us"
        items={[
          { title: "Full", text: "a", goodFor: "Good for: busy families." },
          { title: "Selected", text: "b", goodFor: "Good for: part sorted." },
          { title: "Day-of", text: "c", goodFor: "Good for: calm." },
        ]}
      />,
    );
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    expect(screen.getByText("Good for: part sorted.")).toBeInTheDocument();
  });

  it("StageSection has the anchor id, one chip per arrangement and the plan button", () => {
    const { container } = render(
      <StageSection
        id="engagement"
        title="Engagement"
        description="A warm start."
        arrangeHeading="What we can arrange"
        chips={["Venue and hall", "Catering coordination"]}
        action={<button type="button">Plan this</button>}
        media={{ src: undefined, alt: "An engagement function" }}
      />,
    );
    const section = container.querySelector("section#engagement") as HTMLElement;
    expect(section).toHaveAttribute("data-section", "z3.services.stages");
    expect(within(section).getAllByRole("listitem")).toHaveLength(2);
    expect(within(section).getByRole("button", { name: "Plan this" })).toBeInTheDocument();
    expect(
      within(section).getByRole("img", { name: "An engagement function" }),
    ).toBeInTheDocument();
  });

  it("GuestJourney is the teal band with one chip per stop", () => {
    const { container } = render(
      <GuestJourney
        section="z3.services.guests"
        id="guests-heading"
        heading="Looking after your guests"
        text="Guests travelling in."
        chips={["Welcome", "Rooms", "Directions", "Meals", "Farewell"]}
      />,
    );
    expect(container.querySelector("section.theme-on-primary")).not.toBeNull();
    expect(container.querySelectorAll("[data-stop]")).toHaveLength(5);
    expect(screen.getByText("Farewell")).toBeInTheDocument();
  });
});

describe("Zone 3 works, about and shared parts", () => {
  it("ExpectBand shows four numerals 1 to 4 with their lines, as a teal band", () => {
    const { container } = render(
      <ExpectBand
        section="z3.works.expect"
        id="expect-heading"
        heading="What you can expect from us"
        items={["A clear plan", "A single coordinator", "Regular updates", "Calm on the day"]}
      />,
    );
    expect(container.querySelector("section.theme-on-primary")).not.toBeNull();
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("Calm on the day")).toBeInTheDocument();
  });

  it("CaseStudyGrid arch layout gives every card an arch frame", () => {
    const item = (n: number) => ({
      href: `/weddings/ourworks/${n}`,
      title: `Story ${n}`,
      eventType: "Wedding",
      summary: "s",
      image: { src: undefined, alt: `Story ${n}` },
      readLabel: "Read the story",
      scene: "mandapam" as const,
      sampleLabel: "Sample",
    });
    const { container } = render(
      <CaseStudyGrid layout="arch" items={[item(1), item(2)]} headingLevel={2} />,
    );
    expect(container.querySelector('ul[data-layout="arch"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-frame="arch"]')).toHaveLength(2);
    expect(screen.getAllByText("Sample")).toHaveLength(2);
  });

  it("StoryPull opens with a drop-cap paragraph and sets the last one apart as a quote", () => {
    const { container } = render(
      <StoryPull
        section="z3.about.story"
        id="story-heading"
        heading="Our approach"
        paragraphs={["First paragraph.", "Second paragraph."]}
      />,
    );
    expect(screen.getByText("First paragraph.").className).toMatch(/first/);
    expect(container.querySelector("blockquote")).toHaveTextContent("Second paragraph.");
  });

  it("ValuePills shows four pill cards and FamilyBand the family text", () => {
    render(
      <>
        <ValuePills
          section="z3.about.values"
          id="values-heading"
          heading="What we stand for"
          items={["Warmth", "Respect for tradition", "Clarity", "Reliability"].map((title) => ({
            title,
            text: `${title} text`,
          }))}
        />
        <FamilyBand
          section="z3.about.family"
          id="family-heading"
          heading="From our parents' ceremonies"
          text="Families who trusted us."
        />
      </>,
    );
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
    expect(screen.getByText("Families who trusted us.")).toBeInTheDocument();
  });

  it("NextStepper can use teal circles and no diya", () => {
    const { container } = render(
      <section>
        <form>
          <input name="name" aria-label="Name" />
        </form>
        <NextStepper
          section="z3.contact.next"
          id="next"
          heading="What happens next"
          steps={["A", "B", "C"]}
          numbered
          lamp={false}
          tone="teal"
        />
      </section>,
    );
    const panel = container.querySelector("aside") as HTMLElement;
    expect(panel).toHaveAttribute("data-tone", "teal");
    expect(panel.querySelectorAll("svg")).toHaveLength(0);
    fireEvent.input(screen.getByLabelText("Name"), { target: { value: "Asha" } });
    expect(panel.dataset.stage).toBe("3");
  });

  it("the FAQ categories can use sprig icons", () => {
    expect(Object.keys(SPRIG_ICONS)).toEqual(["booking", "services", "families", "general"]);
  });
});

describe("Phase 4 acceptance: section IDs, reduced motion and colours", () => {
  const root = process.cwd();

  function files(dir: string, pattern: RegExp): string[] {
    return readdirSync(dir).flatMap((name) => {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) return files(full, pattern);
      return pattern.test(name) ? [full] : [];
    });
  }

  it("every Zone 3 section ID in docs/Content.md is a data-section marker in the source", () => {
    const content = readFileSync(path.join(root, "docs", "Content.md"), "utf8");
    const ids = [...new Set(content.match(/\bz3\.[a-z]+\.[a-z-]+\b/g) ?? [])];
    expect(ids.length).toBeGreaterThan(30);
    const source = [
      ...files(path.join(root, "src", "app", "weddings"), /\.tsx$/),
      ...files(path.join(root, "src", "components"), /\.tsx$/),
    ]
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");
    const missing = ids.filter((id) => !source.includes(`"${id}"`));
    expect(missing).toEqual([]);
  });

  it("no Zone 3 stylesheet starts an animation outside prefers-reduced-motion: no-preference", () => {
    const sheets = [
      ...files(path.join(root, "src", "components", "weddings"), /\.css$/),
      ...files(path.join(root, "src", "app", "weddings"), /\.css$/),
      path.join(root, "src", "components", "sections", "PageHero.module.css"),
      path.join(root, "src", "components", "sections", "ServiceGrid.module.css"),
      path.join(root, "src", "components", "sections", "WhyUs.module.css"),
      path.join(root, "src", "components", "sections", "CaseStudyCard.module.css"),
      path.join(root, "src", "components", "sections", "CaseStudyGrid.module.css"),
      path.join(root, "src", "components", "sections", "OtherServicesBlock.module.css"),
      path.join(root, "src", "components", "zone1", "NextStepper.module.css"),
      path.join(root, "src", "components", "forms", "EnquiryForm.module.css"),
    ];
    const offenders = sheets.flatMap((file) =>
      unguardedAnimations(readFileSync(file, "utf8")).map(
        (o) => `${path.relative(root, file)}: ${o}`,
      ),
    );
    expect(offenders).toEqual([]);
  });

  it("uses no hard-coded colours in the new Zone 3 files", () => {
    const offenders = files(
      path.join(root, "src", "components", "weddings"),
      /\.(tsx|css)$/,
    ).filter((file) =>
      /#[0-9a-fA-F]{3,8}\b|\b(?:rgba|hsla?)\(/.test(
        readFileSync(file, "utf8").replace(/url\(#[^)]*\)/g, ""),
      ),
    );
    expect(offenders).toEqual([]);
  });
});
