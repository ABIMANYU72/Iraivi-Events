import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CaseStudyFilter } from "@/components/sections/CaseStudyFilter";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { PostCard } from "@/components/sections/PostCard";
import { AreaBand } from "@/components/zone1/AreaBand";
import { BigPhone } from "@/components/zone1/BigPhone";
import { ComparePanel } from "@/components/zone1/ComparePanel";
import { ContactQuick } from "@/components/zone1/ContactQuick";
import { FaqGroups } from "@/components/zone1/FaqGroups";
import { JourneyTimeline } from "@/components/zone1/JourneyTimeline";
import { NextStepper } from "@/components/zone1/NextStepper";
import { NoteBand } from "@/components/zone1/NoteBand";
import { PromisePanel } from "@/components/zone1/PromisePanel";
import { TeamGrid } from "@/components/zone1/TeamGrid";
import { ValueCards } from "@/components/zone1/ValueCards";
import { WorksEmpty } from "@/components/zone1/WorksEmpty";

vi.mock("next/navigation", () => ({ usePathname: () => "/ourworks" }));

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

describe("Services page parts", () => {
  it("ComparePanel shows both answers around a decorative divider, and the footnote", () => {
    const { container } = render(
      <ComparePanel
        section="z1.services.compare"
        id="compare-heading"
        heading="Which one is right for you?"
        left="Left answer"
        right="Right answer"
        footnote="Not sure?"
      />,
    );
    expect(container.querySelector('[data-section="z1.services.compare"]')).not.toBeNull();
    expect(
      screen.getByRole("heading", { name: "Which one is right for you?" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Left answer")).toBeInTheDocument();
    expect(screen.getByText("Right answer")).toBeInTheDocument();
    expect(screen.getByText("Not sure?")).toBeInTheDocument();
    expect(container.querySelectorAll('[aria-hidden="true"]').length).toBeGreaterThan(0);
  });
});

describe("Our Works parts", () => {
  const options = [
    { value: "all", label: "All", href: "/ourworks" },
    { value: "milestone", label: "Milestone Weddings", href: "/ourworks?zone=milestone" },
  ];

  it("CaseStudyFilter keeps links with aria-current and adds a sliding pill once measured", () => {
    const { container } = render(
      <CaseStudyFilter
        label="Filter"
        options={options}
        active="milestone"
        section="z1.works.filter"
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Filter" });
    expect(nav).toHaveAttribute("data-section", "z1.works.filter");
    expect(within(nav).getByRole("link", { name: "Milestone Weddings" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(nav).getByRole("link", { name: "All" })).not.toHaveAttribute("aria-current");
    expect(container.querySelectorAll('li[aria-hidden="true"]')).toHaveLength(1);
  });

  it("CaseStudyGrid masonry wraps each card in a reveal and tags the layout", () => {
    const item = {
      href: "/ourworks/a",
      title: "A",
      eventType: "Wedding",
      summary: "Summary",
      image: { src: undefined, alt: "A" },
      readLabel: "Read the story",
      scene: "family" as const,
    };
    const { container } = render(
      <CaseStudyGrid layout="masonry" items={[item]} headingLevel={2} />,
    );
    expect(container.querySelector('ul[data-layout="masonry"]')).not.toBeNull();
    expect(container.querySelector("li [data-direction='scale']")).not.toBeNull();
  });

  it("NoteBand renders its line between two dividers and hides when empty", () => {
    const { container, rerender } = render(
      <NoteBand section="z1.works.process-note" text="A note" />,
    );
    expect(screen.getByText("A note")).toBeInTheDocument();
    expect(container.querySelector('[data-section="z1.works.process-note"]')).not.toBeNull();
    rerender(<NoteBand section="z1.works.process-note" text="" />);
    expect(container.querySelector("section")).toBeNull();
  });

  it("WorksEmpty offers the two contact buttons", () => {
    render(
      <WorksEmpty
        section="z1.works.empty"
        text="Being added."
        actions={[
          { label: "Call", href: "tel:+910000000000", variant: "primary" },
          { label: "WhatsApp", href: "https://wa.me/910000000000", variant: "whatsapp" },
        ]}
      />,
    );
    expect(screen.getByText("Being added.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Call/ })).toHaveAttribute("href", "tel:+910000000000");
    expect(screen.getByRole("link", { name: /WhatsApp/ })).toBeInTheDocument();
  });
});

describe("About page parts", () => {
  it("JourneyTimeline lists the steps in order with a decorative line", () => {
    const { container } = render(
      <JourneyTimeline
        section="z1.about.journey"
        id="journey-heading"
        heading="How we grew"
        steps={[
          { title: "One", text: "First" },
          { title: "Two", text: "Second" },
          { title: "Three", text: "Third" },
        ]}
      />,
    );
    const headings = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(headings).toEqual(["One", "Two", "Three"]);
    expect(container.querySelector("ol")?.style.getPropertyValue("--progress")).not.toBe("");
  });

  it("ValueCards numbers four cards and keeps each sentence in the page", () => {
    render(
      <ValueCards
        section="z1.about.values"
        id="values-heading"
        heading="What we stand for"
        items={["A", "B", "C", "D"].map((title) => ({ title, text: `${title} text` }))}
      />,
    );
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
    expect(screen.getByText("D text")).toBeInTheDocument();
    expect(screen.getByText("04")).toBeInTheDocument();
  });

  it("PromisePanel lists every promise with a tick", () => {
    const { container } = render(
      <PromisePanel
        section="z1.about.promise"
        id="promise-heading"
        heading="Our promises to you"
        items={["One", "Two", "Three", "Four"]}
      />,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(container.querySelectorAll("li svg")).toHaveLength(4);
  });

  it("TeamGrid hides itself while there are no members and shows them when added", () => {
    const { container, rerender } = render(
      <TeamGrid section="z1.about.team" id="team-heading" heading="Our team" members={[]} />,
    );
    expect(container.querySelector("section")).toBeNull();
    rerender(
      <TeamGrid
        section="z1.about.team"
        id="team-heading"
        heading="Our team"
        members={[{ name: "Asha", role: "Coordinator" }]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Asha" })).toBeInTheDocument();
    expect(screen.getByText("Coordinator")).toBeInTheDocument();
  });

  it("AreaBand shows the text beside a decorative map with a pin", () => {
    const { container } = render(
      <AreaBand
        section="z1.about.area"
        id="area-heading"
        heading="Where we work"
        text="Mayiladuthurai."
      />,
    );
    expect(screen.getByText("Mayiladuthurai.")).toBeInTheDocument();
    expect(
      container.querySelector('[data-section="z1.about.area"] svg[aria-hidden="true"]'),
    ).not.toBeNull();
  });
});

describe("Contact page parts", () => {
  it("BigPhone is one link to the number and keeps the digits readable", () => {
    render(<BigPhone display="+91 99628 40408" href="tel:+919962840408" />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "tel:+919962840408");
    expect(link.textContent?.replace(/ /g, " ")).toBe("+91 99628 40408");
  });

  it("ContactQuick marks Call and WhatsApp as emphasised cards", () => {
    const { container } = render(
      <ContactQuick
        section="z1.contact.quick"
        label="Contact"
        cards={[
          {
            id: "call",
            label: "Call us",
            icon: null,
            content: <a href="tel:1">1</a>,
            emphasis: true,
          },
          { id: "email", label: "Email", icon: null, content: <a href="mailto:a@b.c">a@b.c</a> },
        ]}
      />,
    );
    expect(container.querySelector('[data-card="call"]')).toHaveAttribute("data-emphasis", "true");
    expect(container.querySelector('[data-card="email"]')).toHaveAttribute(
      "data-emphasis",
      "false",
    );
    expect(screen.getByRole("list", { name: "Contact" })).toBeInTheDocument();
  });

  it("NextStepper advances as the neighbouring form fills in, and only reads the form", () => {
    const { container } = render(
      <section>
        <form>
          <input name="name" aria-label="Name" />
          <input name="phone" aria-label="Phone" />
          <input name="website" tabIndex={-1} aria-label="Hidden trap" />
        </form>
        <NextStepper
          section="z1.contact.form.next"
          id="next"
          heading="What happens next"
          steps={["1. Read", "2. Call", "3. Quote"]}
        />
      </section>,
    );
    const panel = container.querySelector("aside") as HTMLElement;
    expect(panel.dataset.stage).toBe("0");
    fireEvent.input(screen.getByLabelText("Name"), { target: { value: "Asha" } });
    expect(panel.dataset.stage).toBe("2");
    fireEvent.input(screen.getByLabelText("Phone"), { target: { value: "99999" } });
    expect(panel.dataset.stage).toBe("3");
    // the honeypot field is ignored
    expect(screen.getByLabelText("Hidden trap")).toHaveValue("");
    expect(screen.getAllByRole("listitem").length).toBeGreaterThanOrEqual(3);
  });
});

describe("Blog and FAQ parts", () => {
  const post = {
    href: "/blog/a",
    title: "A post",
    description: "About a post",
    dateLabel: "1 May 2026",
    isoDate: "2026-05-01",
    readingLabel: "3 min read",
    tags: ["Planning"],
  };

  it("PostCard rich shows the tag pill above the title and keeps one link per card", () => {
    const { container } = render(<PostCard {...post} rich featured />);
    expect(screen.getByText("Planning")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(container.querySelector("article")).toHaveAttribute("data-featured", "true");
    expect(screen.getByText("3 min read")).toBeInTheDocument();
  });

  it("FaqGroups pairs a category list with the questions", () => {
    const { container } = render(
      <FaqGroups
        section="z1.faqs.groups"
        label="FAQs"
        groups={[
          {
            id: "booking",
            label: "Booking",
            items: [{ id: "q-a", question: "Q A?", answer: "A" }],
          },
          { id: "general", label: "General", items: [] },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "FAQs" });
    // groups without questions are left out of the list
    expect(within(nav).getAllByRole("link")).toHaveLength(1);
    expect(within(nav).getByRole("link", { name: "Booking" })).toHaveAttribute(
      "href",
      "#faq-group-booking",
    );
    expect(container.querySelector("#faq-group-booking")).not.toBeNull();
    expect(screen.getByRole("button", { name: /Q A\?/ })).toBeInTheDocument();
  });
});

describe("Phase 2 acceptance: section IDs and reduced motion", () => {
  const root = process.cwd();

  function files(dir: string, pattern: RegExp): string[] {
    return readdirSync(dir).flatMap((name) => {
      const full = path.join(dir, name);
      if (statSync(full).isDirectory()) return files(full, pattern);
      return pattern.test(name) ? [full] : [];
    });
  }

  it("every Zone 1 section ID in docs/Content.md is a data-section marker in the source", () => {
    const content = readFileSync(path.join(root, "docs", "Content.md"), "utf8");
    const ids = [...new Set(content.match(/\bz1\.[a-z]+\.[a-z-]+\b/g) ?? [])];
    expect(ids.length).toBeGreaterThan(25);
    const source = [
      ...files(path.join(root, "src", "app", "(main)"), /\.tsx$/),
      ...files(path.join(root, "src", "components"), /\.tsx$/),
      ...files(path.join(root, "src", "content", "main"), /\.ts$/),
    ]
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");
    const missing = ids.filter(
      (id) => !source.includes(`"${id}"`) && !source.includes(`\`${id}\``),
    );
    expect(missing).toEqual([]);
  });

  /** Declarations that start an animation must sit inside (prefers-reduced-motion: no-preference). */
  function unguardedAnimations(css: string): string[] {
    const stack: string[] = [];
    const offenders: string[] = [];
    let buffer = "";
    for (const char of css.replace(/\/\*[\s\S]*?\*\//g, "")) {
      if (char === "{") {
        stack.push(buffer.trim());
        buffer = "";
      } else if (char === "}") {
        stack.pop();
        buffer = "";
      } else if (char === ";") {
        const declaration = buffer.trim();
        buffer = "";
        const inKeyframes = stack.some((rule) => rule.startsWith("@keyframes"));
        const guarded = stack.some((rule) =>
          rule.includes("prefers-reduced-motion: no-preference"),
        );
        if (!inKeyframes && /^animation(-name)?\s*:/.test(declaration) && !guarded) {
          offenders.push(`${stack[stack.length - 1] ?? ""} { ${declaration} }`);
        }
      } else {
        buffer += char;
      }
    }
    return offenders;
  }

  it("the animation check itself tells guarded from unguarded rules", () => {
    const css =
      ".a { animation: spin 1s; } @media (prefers-reduced-motion: no-preference) { .b { animation: spin 1s; } } @keyframes spin { to { opacity: 1; } }";
    expect(unguardedAnimations(css)).toEqual([".a { animation: spin 1s }"]);
  });

  it("no Zone 1 stylesheet starts an animation outside prefers-reduced-motion: no-preference", () => {
    const sheets = [
      ...files(path.join(root, "src", "components", "zone1"), /\.css$/),
      ...files(path.join(root, "src", "app", "(main)"), /\.css$/),
      ...[
        "PageHero",
        "PhraseStrip",
        "ZoneCards",
        "WhyUs",
        "ServiceGrid",
        "CaseStudyCard",
        "CaseStudyGrid",
        "CaseStudyFilter",
        "FaqTeaser",
        "Hero",
        "PostCard",
      ].map((name) => path.join(root, "src", "components", "sections", `${name}.module.css`)),
      path.join(root, "src", "components", "ui", "Accordion.module.css"),
      path.join(root, "src", "components", "graphics", "SparkleDots.module.css"),
      path.join(root, "src", "components", "graphics", "PinGlow.module.css"),
    ];
    const offenders = sheets.flatMap((file) =>
      unguardedAnimations(readFileSync(file, "utf8")).map(
        (o) => `${path.relative(root, file)}: ${o}`,
      ),
    );
    expect(offenders).toEqual([]);
  });
});

// jsdom has no layout, so the filter's measurements are all zero; make sure that does not throw
describe("act helper sanity", () => {
  it("renders the filter inside act without warnings", () => {
    act(() => {
      render(
        <CaseStudyFilter
          label="F"
          options={[{ value: "all", label: "All", href: "/" }]}
          active="all"
        />,
      );
    });
    expect(screen.getByRole("link", { name: "All" })).toBeInTheDocument();
  });
});
