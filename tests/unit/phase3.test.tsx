import { fireEvent, render, screen, within } from "@testing-library/react";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CareTimeline } from "@/components/milestone/CareTimeline";
import { CeremonyBlock } from "@/components/milestone/CeremonyBlock";
import { CeremonyMedallions } from "@/components/milestone/CeremonyMedallions";
import { DiyaProcess } from "@/components/milestone/DiyaProcess";
import { GalleryCards } from "@/components/milestone/GalleryCards";
import { GalleryTabs } from "@/components/milestone/GalleryTabs";
import { MilestoneCompare } from "@/components/milestone/MilestoneCompare";
import { PackageSelector } from "@/components/milestone/PackageSelector";
import { StatsBand } from "@/components/milestone/StatsBand";
import { StayMosaic } from "@/components/milestone/StayMosaic";
import { StoryStack } from "@/components/milestone/StoryStack";
import { ValueRow } from "@/components/milestone/ValueRow";
import { FaqCategoryNav, DEVOTIONAL_ICONS } from "@/components/zone1/FaqCategoryNav";
import { QuoteSlider } from "@/components/zone1/QuoteSlider";
import { Gallery } from "@/components/ui/Gallery";
import { StatsStrip } from "@/components/ui/StatsStrip";
import { unguardedAnimations } from "./cssMotion";

vi.mock("next/navigation", () => ({ usePathname: () => "/60th-wedding-thirukadaiyur" }));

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

const LABELS = { open: "View larger image", close: "Close", previous: "Previous", next: "Next" };

describe("Zone 2 home parts", () => {
  it("DiyaProcess lists the steps with a decorative track and a diya", () => {
    const { container } = render(
      <DiyaProcess
        section="z2.home.process"
        heading="How it works"
        steps={[
          { title: "Share", text: "A" },
          { title: "Receive", text: "B" },
          { title: "Confirm", text: "C" },
        ]}
      />,
    );
    expect(container.querySelector('[data-section="z2.home.process"]')).not.toBeNull();
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Share",
      "Receive",
      "Confirm",
    ]);
    expect(container.querySelector('li[aria-hidden="true"] svg')).not.toBeNull();
    expect(container.querySelectorAll("[data-step]")).toHaveLength(3);
  });

  it("PackageSelector moves its gold pill with the chosen option and keeps real radios", () => {
    const { container } = render(
      <PackageSelector
        guests={[
          { id: "g50", label: "50 Guests", guestCount: "Up to 50" },
          { id: "g100", label: "100 Guests", guestCount: "50 to 100" },
        ]}
        kaalam={[
          { id: "oru", label: "Oru Kaalam" },
          { id: "irandu", label: "Irandu Kaalam" },
        ]}
        services={[
          { id: "basic", label: "Basic" },
          { id: "premium", label: "Premium" },
        ]}
        groupLabels={{ guests: "Guests", kaalam: "Kaalam", service: "Service" }}
        summaryTemplate="{guests} · {kaalam} · {service}"
        buttonLabel="Ask"
        footnote="Footnote"
        wide
      />,
    );
    const sliders = Array.from(
      container.querySelectorAll<HTMLElement>('span[aria-hidden="true"]'),
    ).filter((el) => el.parentElement?.style.getPropertyValue("--count") === "2");
    expect(sliders).toHaveLength(3);
    expect(sliders[0]?.parentElement?.style.getPropertyValue("--index")).toBe("0");
    fireEvent.click(screen.getByRole("radio", { name: "100 Guests" }));
    expect(sliders[0]?.parentElement?.style.getPropertyValue("--index")).toBe("1");
    expect(screen.getByTestId("package-summary")).toHaveTextContent(
      "100 Guests · Oru Kaalam · Basic",
    );
    expect(container.querySelector('[data-wide="true"]')).not.toBeNull();
  });

  it("MilestoneCompare shows three thumbnails and every chip, and marks the premium card", () => {
    const { container } = render(
      <MilestoneCompare
        section="z2.home.compare"
        id="compare-heading"
        heading="See the difference in our gallery"
        footnote="Exact inclusions depend on the arrangement."
        groups={[
          {
            id: "basic",
            title: "Basic service ceremonies",
            chips: ["Pooja Arrangement", "Prasadam Setup", "Altar Decoration", "Guest Room"].map(
              (label) => ({ label }),
            ),
            thumbs: ["01", "02", "03"].map((n) => ({
              file: `gallery/basic/${n}.webp`,
              alt: `Basic ${n}`,
            })),
            buttonLabel: "See Basic photos",
            href: "/x",
          },
          {
            id: "premium",
            title: "Premium service ceremonies",
            chips: [{ label: "Welcome Decoration" }],
            thumbs: [],
            buttonLabel: "See Premium photos",
            href: "/y",
            featured: true,
          },
        ]}
      />,
    );
    const basic = container.querySelector('[data-group="basic"]') as HTMLElement;
    expect(within(basic).getAllByRole("img")).toHaveLength(3);
    expect(within(basic).getByText("Guest Room")).toBeInTheDocument();
    expect(container.querySelector('[data-group="premium"]')).toHaveAttribute(
      "data-featured",
      "true",
    );
    expect(screen.getByRole("link", { name: "See Premium photos" })).toHaveAttribute("href", "/y");
    expect(screen.getByText("Exact inclusions depend on the arrangement.")).toBeInTheDocument();
  });

  it("StatsStrip counts up the numbers and still reads the full value", () => {
    const { container } = render(
      <StatsStrip
        stats={[
          { value: "250+", label: "Ceremonies" },
          { value: "Years", label: "Odd" },
        ]}
        layout="band"
      />,
    );
    expect(container.querySelector('dl[data-layout="band"]')).not.toBeNull();
    expect(screen.getAllByText("250+")).toHaveLength(2);
    expect(screen.getAllByText("Years")).toHaveLength(1);
  });

  it("QuoteSlider can show a family photo and slides its quotes", () => {
    const { container } = render(
      <QuoteSlider
        section="z2.home.testimonials"
        heading="Client Testimonials"
        subheading="Trusted experiences"
        ornament
        transition="slide"
        labels={{ previous: "Previous", next: "Next", pause: "Pause", play: "Play" }}
        items={[
          { quote: "One", author: "A", photo: <span role="img" aria-label="family a" /> },
          { quote: "Two", author: "B", photo: <span role="img" aria-label="family b" /> },
        ]}
      />,
    );
    expect(container.querySelector('[data-transition="slide"]')).not.toBeNull();
    expect(screen.getByRole("img", { name: "family a" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(container.querySelectorAll('figure[data-active="true"]')).toHaveLength(1);
    expect(screen.getByText("Two").closest("figure")).toHaveAttribute("data-active", "true");
  });
});

describe("Zone 2 services parts", () => {
  it("CeremonyBlock shows the numeral, the bullets, the button and the anchor id", () => {
    const { container } = render(
      <CeremonyBlock
        id="sathabhishekam"
        tag="80th wedding ceremony"
        title="Sathabhishekam"
        text="Arranged with care."
        coversHeading="What your plan covers"
        covers={["Venue options", "Rituals", "All arrangements"]}
        customsLine="Your family's customs shape the ceremony."
        action={<button type="button">Plan this ceremony</button>}
        image={{ file: "gallery/basic/12.webp", alt: "Blessed couple" }}
        imageFirst
      />,
    );
    const section = container.querySelector("section#sathabhishekam") as HTMLElement;
    expect(section).toHaveAttribute("data-section", "z2.services.ceremonies");
    expect(within(section).getByText("80")).toBeInTheDocument();
    expect(within(section).getByText("Venue options")).toBeInTheDocument();
    expect(within(section).getByRole("button", { name: "Plan this ceremony" })).toBeInTheDocument();
    expect(within(section).getByRole("img", { name: "Blessed couple" })).toBeInTheDocument();
  });

  it("CareTimeline gives each point a diya and a heading", () => {
    const { container } = render(
      <CareTimeline
        section="z2.services.care"
        id="care-heading"
        heading="We look after the whole ceremony"
        items={[
          { title: "Before", text: "x" },
          { title: "On the day", text: "y" },
          { title: "After", text: "z" },
        ]}
      />,
    );
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(3);
    expect(container.querySelectorAll('span[aria-hidden="true"] svg')).toHaveLength(3);
  });

  it("StayMosaic shows each real photo with its caption chip", () => {
    render(
      <StayMosaic
        section="z2.services.stay"
        id="stay-heading"
        heading="Stay and meals"
        text="Rooms and meals."
        tiles={[
          { file: "gallery/basic/13.webp", alt: "Guest room", label: "Guest Room" },
          { file: "gallery/basic/16.webp", alt: "Dining hall", label: "Dining Hall" },
        ]}
      />,
    );
    expect(screen.getAllByRole("img")).toHaveLength(2);
    expect(screen.getByText("Guest Room")).toBeInTheDocument();
    expect(screen.getByText("Dining Hall")).toBeInTheDocument();
  });

  it("GalleryCards stack three real photos per card with their captions", () => {
    render(
      <GalleryCards
        section="z2.services.gallery-cards"
        id="gallery-block-heading"
        heading="What our arrangements look like"
        text="Basic and Premium."
        cards={[
          {
            id: "basic",
            title: "Basic service ceremonies",
            text: "Pooja arrangement.",
            linkLabel: "See Basic photos",
            href: "/ourworks?service=basic#gallery",
            thumbs: ["01", "02", "03"].map((n) => ({
              file: `gallery/basic/${n}.webp`,
              alt: `Photo ${n}`,
              caption: `Caption ${n}`,
            })),
          },
        ]}
      />,
    );
    expect(screen.getAllByRole("img")).toHaveLength(3);
    expect(screen.getByText("Caption 02")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /See Basic photos/ })).toHaveAttribute(
      "href",
      "/ourworks?service=basic#gallery",
    );
  });
});

describe("Zone 2 gallery", () => {
  const images = ["a", "b", "c"].map((n) => ({
    src: `/${n}.webp`,
    alt: `Photo ${n}`,
    caption: `Caption ${n}`,
  }));

  it("numbers the thumbnails and uses masonry columns", () => {
    const { container } = render(
      <Gallery images={images} labels={LABELS} layout="masonry" numbered lightbox="rich" />,
    );
    expect(container.querySelector('ul[data-layout="masonry"]')).not.toBeNull();
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("the rich lightbox shows a counter, steps by keyboard and swipes on touch", () => {
    render(<Gallery images={images} labels={LABELS} lightbox="rich" />);
    fireEvent.click(screen.getAllByRole("button")[0] as HTMLElement);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("1 / 3")).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(within(dialog).getByText("2 / 3")).toBeInTheDocument();
    const figure = dialog.querySelector("figure") as HTMLElement;
    fireEvent.pointerDown(figure, { pointerType: "touch", clientX: 300 });
    fireEvent.pointerUp(figure, { pointerType: "touch", clientX: 120 });
    expect(within(dialog).getByText("3 / 3")).toBeInTheDocument();
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("the plain lightbox has no counter", () => {
    render(<Gallery images={images} labels={LABELS} />);
    fireEvent.click(screen.getAllByRole("button")[0] as HTMLElement);
    expect(screen.queryByText("1 / 3")).toBeNull();
  });

  it("GalleryTabs keeps working tabs, adds a sliding pill and can be sticky", () => {
    const { container } = render(
      <GalleryTabs
        sticky
        label="Galleries"
        initialId="basic"
        tabs={[
          { id: "basic", label: "Basic", panel: <p>Basic photos</p> },
          { id: "premium", label: "Premium", panel: <p>Premium photos</p> },
        ]}
      />,
    );
    expect(container.querySelector('[data-sticky="true"]')).not.toBeNull();
    expect(container.querySelector('[role="tablist"] > span[aria-hidden="true"]')).not.toBeNull();
    fireEvent.click(screen.getByRole("tab", { name: "Premium" }));
    expect(screen.getByRole("tab", { name: "Premium" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Premium photos")).toBeVisible();
  });
});

describe("Zone 2 about and FAQ parts", () => {
  it("StoryStack lists the three points as cards with numerals", () => {
    const { container } = render(
      <StoryStack
        section="z2.about.story"
        points={[
          { title: "Our Approach", text: "A" },
          { title: "Our Commitment", text: "B" },
          { title: "Our Experience", text: "C" },
        ]}
      />,
    );
    expect(container.querySelector('[data-section="z2.about.story"]')).not.toBeNull();
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(3);
    expect(container.querySelectorAll("li > article")).toHaveLength(3);
  });

  it("CeremonyMedallions link to the service anchors with the full ceremony name", () => {
    render(
      <CeremonyMedallions
        section="z2.about.ceremonies"
        id="ceremonies-heading"
        heading="Our ceremonies"
        text="We arrange them."
        items={[
          {
            id: "sathabhishekam",
            numeral: "80",
            title: "Sathabhishekam",
            tag: "80th wedding ceremony",
            href: "/60th-wedding-thirukadaiyur/services#sathabhishekam",
          },
        ]}
      />,
    );
    expect(
      screen.getByRole("link", { name: "Sathabhishekam (80th wedding ceremony)" }),
    ).toHaveAttribute("href", "/60th-wedding-thirukadaiyur/services#sathabhishekam");
  });

  it("ValueRow shows four values and StatsBand hides when the flag is off", () => {
    const { container, rerender } = render(
      <>
        <ValueRow
          section="z2.about.values"
          id="values-heading"
          heading="What we stand for"
          items={["Respect", "Comfort", "Clarity", "Presence"].map((title) => ({
            title,
            text: `${title} text`,
          }))}
        />
        <StatsBand section="z2.about.stats" stats={[{ value: "15+", label: "Years" }]} enabled />
      </>,
    );
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
    expect(container.querySelector('[data-section="z2.about.stats"]')).not.toBeNull();
    rerender(
      <StatsBand
        section="z2.about.stats"
        stats={[{ value: "15+", label: "Years" }]}
        enabled={false}
      />,
    );
    expect(container.querySelector('[data-section="z2.about.stats"]')).toBeNull();
  });

  it("FaqCategoryNav can use the temple-bell and lotus icons", () => {
    const { container } = render(
      <FaqCategoryNav
        label="FAQs"
        icons={DEVOTIONAL_ICONS}
        categories={[
          { id: "ceremonies", label: "Ceremonies" },
          { id: "arrangements", label: "Arrangements" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "FAQs" });
    expect(within(nav).getAllByRole("link")).toHaveLength(2);
    expect(container.querySelectorAll("svg.lucide-bell")).toHaveLength(1);
    expect(container.querySelectorAll("svg.lucide-flower-2")).toHaveLength(1);
  });
});

describe("Phase 3 acceptance: section IDs and reduced motion", () => {
  const root = process.cwd();

  function files(dir: string, pattern: RegExp): string[] {
    return readdirSync(dir).flatMap((name) => {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) return files(full, pattern);
      return pattern.test(name) ? [full] : [];
    });
  }

  it("every Zone 2 section ID in docs/Content.md is a data-section marker in the source", () => {
    const content = readFileSync(path.join(root, "docs", "Content.md"), "utf8");
    const ids = [...new Set(content.match(/\bz2\.[a-z]+\.[a-z-]+\b/g) ?? [])];
    expect(ids.length).toBeGreaterThan(35);
    const source = [
      ...files(path.join(root, "src", "app", "60th-wedding-thirukadaiyur"), /\.tsx$/),
      ...files(path.join(root, "src", "components"), /\.tsx$/),
      ...files(path.join(root, "src", "content", "milestone"), /\.ts$/),
    ]
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");
    const missing = ids.filter((id) => !source.includes(`"${id}"`));
    expect(missing).toEqual([]);
  });

  it("no Zone 2 stylesheet starts an animation outside prefers-reduced-motion: no-preference", () => {
    const sheets = [
      ...files(path.join(root, "src", "components", "milestone"), /\.css$/),
      ...files(path.join(root, "src", "app", "60th-wedding-thirukadaiyur"), /\.css$/),
      ...["CurtainWipe", "Reveal", "Marquee"].map((name) =>
        path.join(root, "src", "components", "motion", `${name}.module.css`),
      ),
      path.join(root, "src", "components", "ui", "Gallery.module.css"),
      path.join(root, "src", "components", "ui", "StatsStrip.module.css"),
      path.join(root, "src", "components", "sections", "WhyUs.module.css"),
      path.join(root, "src", "components", "sections", "PostCard.module.css"),
      path.join(root, "src", "components", "sections", "PostParts.module.css"),
      path.join(root, "src", "components", "zone1", "QuoteSlider.module.css"),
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

  it("uses no hard-coded colours in the new Zone 2 files", () => {
    const offenders = files(
      path.join(root, "src", "components", "milestone"),
      /\.(tsx|css)$/,
    ).filter((file) =>
      /#[0-9a-fA-F]{3,8}\b|\b(?:rgba|hsla?)\(/.test(
        readFileSync(file, "utf8").replace(/url\(#[^)]*\)/g, ""),
      ),
    );
    expect(offenders).toEqual([]);
  });
});
