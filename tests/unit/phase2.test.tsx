import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CaseStudyFilter } from "@/components/sections/CaseStudyFilter";
import { CaseStudyGrid } from "@/components/sections/CaseStudyGrid";
import { PostCard } from "@/components/sections/PostCard";
import { WhereWeWork } from "@/components/about/WhereWeWork";
import { BigPhone } from "@/components/zone1/BigPhone";
import { ComparePanel } from "@/components/zone1/ComparePanel";
import { DetailsPanel } from "@/components/contact/DetailsPanel";
import { FaqGroups } from "@/components/zone1/FaqGroups";
import { NextStepper } from "@/components/zone1/NextStepper";
import { NoteBand } from "@/components/zone1/NoteBand";
import { WorksEmpty } from "@/components/zone1/WorksEmpty";
import { unguardedAnimations } from "./cssMotion";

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
  it("WhereWeWork shows the details beside the map, which loads Google only on request", () => {
    const { container } = render(
      <WhereWeWork
        section="z1.about.area"
        id="area-heading"
        heading="Where we work"
        intro="Mayiladuthurai."
        remote={["Another country?", "Another city?"]}
        labels={{
          visit: "Visit",
          address: "Address",
          hours: "Hours",
          call: "Call us",
          whatsapp: "Chat on WhatsApp",
        }}
        map={{
          title: "Map",
          button: "Load map",
          note: "n",
          directions: "Directions",
          open: "Open",
        }}
      />,
    );
    expect(screen.getByText("Mayiladuthurai.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Call us/ })).toHaveAttribute(
      "href",
      "tel:+919962840408",
    );
    // the address is shown once, beside the map and not on it
    expect(container.querySelectorAll("address")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Load map" })).toBeInTheDocument();
    expect(container.querySelector("iframe")).toBeNull();
  });
});

describe("Contact page parts", () => {
  it("BigPhone is one link to the number and keeps the digits readable", () => {
    render(<BigPhone display="+91 99628 40408" href="tel:+919962840408" />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "tel:+919962840408");
    expect(link.textContent?.replace(/ /g, " ")).toBe("+91 99628 40408");
  });

  it("DetailsPanel marks Call and WhatsApp as emphasised tiles", () => {
    const { container } = render(
      <DetailsPanel
        section="z1.contact.quick"
        label="Contact"
        followLabel="Follow us"
        zone="main"
        frame="plain"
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
      ...files(path.join(root, "src", "app", "contactus"), /\.tsx$/),
      ...files(path.join(root, "src", "app", "aboutus"), /\.tsx$/),
      ...files(path.join(root, "src", "app", "privacy-policy"), /\.tsx$/),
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
