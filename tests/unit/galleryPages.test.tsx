import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MainGalleryPage, ZoneGalleryPage } from "@/components/gallery/GalleryPages";
import { pickActive } from "@/lib/gallery/scrollSpy";
import type { ResolvedGalleryService } from "@/lib/media/gallery";
import { galleryPage as mainPage } from "@/content/main/galleryPage";
import { galleryPage as milestonePage } from "@/content/milestone/galleryPage";
import { galleryPage as weddingsPage } from "@/content/weddings/galleryPage";

vi.mock("next/navigation", () => ({ usePathname: () => "/gallery" }));

beforeEach(() => {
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
      takeRecords() {
        return [];
      }
    },
  );
});

const service = (
  zone: "milestone" | "weddings",
  id: string,
  title: string,
  photos = 3,
  summary?: string,
): ResolvedGalleryService => ({
  zone,
  id,
  title: { en: title },
  ...(summary ? { summary: { en: summary } } : {}),
  items: Array.from({ length: photos }, (_, i) => ({
    kind: "photo" as const,
    key: `p:${id}-${i}`,
    image: { src: `/images/${id}-${i}.webp`, width: 800, height: 600 },
    alt: `${title} ${i + 1}`,
    caption: `${title} caption ${i + 1}`,
    sample: false,
  })),
});

const milestone = [
  service("milestone", "hall-and-decoration", "Hall and Decoration"),
  service("milestone", "pooja-and-rituals", "Pooja and Rituals", 2, "Rituals of the day."),
];
const weddings = [
  service("weddings", "venue-and-hall", "Venue and Hall"),
  service("weddings", "catering", "Catering", 1),
  service("weddings", "decoration-and-stage", "Decoration and Stage"),
];

const zoneProps = (zone: "milestone" | "weddings", services: ResolvedGalleryService[]) => ({
  zone,
  intro: (zone === "milestone" ? milestonePage : weddingsPage).intro,
  sections: (zone === "milestone" ? milestonePage : weddingsPage).sections,
  services,
});

describe("ZoneGalleryPage", () => {
  it("has the title, the zone's intro, a sticky nav and one section per service in order", () => {
    const { container } = render(<ZoneGalleryPage {...zoneProps("weddings", weddings)} />);
    expect(screen.getByRole("heading", { level: 1, name: "Gallery" })).toBeInTheDocument();
    expect(
      screen.getByText(
        "Photos and videos from the weddings, engagements and receptions we have planned.",
      ),
    ).toBeInTheDocument();
    const nav = screen.getByRole("navigation", { name: "Gallery services" });
    expect(nav).toHaveAttribute("data-section", "z3.gallery.nav");
    expect(
      within(nav)
        .getAllByRole("link")
        .map((a) => a.getAttribute("href")),
    ).toEqual(["#venue-and-hall", "#catering", "#decoration-and-stage"]);
    const sections = Array.from(container.querySelectorAll("section[data-service]"));
    expect(sections.map((s) => s.id)).toEqual([
      "venue-and-hall",
      "catering",
      "decoration-and-stage",
    ]);
    expect(sections.every((s) => s.getAttribute("data-section") === "z3.gallery.service")).toBe(
      true,
    );
    expect(container.querySelector('[data-section="z3.gallery.hero"]')).not.toBeNull();
  });

  it("shows each service title as an H2 (with its summary when it has one) over a carousel", () => {
    render(<ZoneGalleryPage {...zoneProps("milestone", milestone)} />);
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual(["Hall and Decoration", "Pooja and Rituals"]);
    expect(screen.getByText("Rituals of the day.")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Pooja and Rituals" })).toHaveAttribute(
      "aria-roledescription",
      "carousel",
    );
    // The carousel is the only region of a service; the section around it is not a second one
    const section = screen.getByRole("region", { name: "Hall and Decoration" }).closest("section");
    expect(section).not.toHaveAttribute("aria-labelledby");
    expect(screen.getAllByRole("region", { name: "Hall and Decoration" })).toHaveLength(1);
  });

  it("gives the zone's frame to the carousels", () => {
    const { rerender } = render(<ZoneGalleryPage {...zoneProps("milestone", milestone)} />);
    expect(screen.getAllByRole("region", { name: /Hall|Pooja/ })[0]).toHaveAttribute(
      "data-frame",
      "scallop",
    );
    rerender(<ZoneGalleryPage {...zoneProps("weddings", weddings)} />);
    expect(screen.getAllByRole("region", { name: /Venue/ })[0]).toHaveAttribute(
      "data-frame",
      "arch",
    );
  });

  it("loads only the first carousel's centre picture eagerly", () => {
    render(<ZoneGalleryPage {...zoneProps("weddings", weddings)} />);
    const centres = Array.from(document.querySelectorAll('[aria-roledescription="carousel"]')).map(
      (r) => r.querySelector('li[data-role="centre"] img')?.getAttribute("loading"),
    );
    expect(centres).toEqual(["eager", "lazy", "lazy"]);
  });

  it("has no nav for a single service", () => {
    render(<ZoneGalleryPage {...zoneProps("weddings", [weddings[0]!])} />);
    expect(screen.queryByRole("navigation", { name: "Gallery services" })).not.toBeInTheDocument();
  });

  it("shows the empty state with Call and WhatsApp, and no nav or carousel, when nothing is visible", () => {
    const { container } = render(<ZoneGalleryPage {...zoneProps("weddings", [])} />);
    expect(
      screen.getByText("Our gallery is being added. Call or WhatsApp us to see photos and videos."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Call Now" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^tel:/),
    );
    expect(screen.getByRole("link", { name: "WhatsApp us" })).toBeInTheDocument();
    expect(container.querySelector('[data-section="z3.gallery.empty"]')).not.toBeNull();
    expect(container.querySelector('[aria-roledescription="carousel"]')).toBeNull();
    expect(screen.queryByRole("navigation", { name: "Gallery services" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Gallery" })).toBeInTheDocument();
  });
});

describe("MainGalleryPage (Zone 1)", () => {
  const props = (
    groups: Array<{ zone: "milestone" | "weddings"; services: ResolvedGalleryService[] }>,
  ) => ({
    intro: mainPage.intro,
    sections: mainPage.sections,
    groups,
    serviceSections: {
      milestone: milestonePage.sections.service,
      weddings: weddingsPage.sections.service,
    },
  });
  const both = props([
    { zone: "milestone", services: milestone },
    { zone: "weddings", services: weddings },
  ]);

  it("has the hero text and two groups, Milestone Weddings first, each in its own zone's theme", () => {
    const { container } = render(<MainGalleryPage {...both} />);
    expect(
      screen.getByText("Photos and videos from the celebrations we plan, organised by service."),
    ).toBeInTheDocument();
    const first = container.querySelector("#milestone-weddings")!;
    const second = container.querySelector("#weddings")!;
    expect(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(first).toHaveAttribute("data-zone", "milestone");
    expect(second).toHaveAttribute("data-zone", "weddings");
    expect(
      within(first as HTMLElement).getByRole("heading", {
        level: 2,
        name: "Milestone Weddings (60th, 70th, 80th)",
      }),
    ).toBeInTheDocument();
    expect(
      within(second as HTMLElement).getByRole("heading", { level: 2, name: "Weddings" }),
    ).toBeInTheDocument();
    expect(container.querySelector('[data-section="z1.gallery.group-milestone"]')).not.toBeNull();
    expect(container.querySelector('[data-section="z1.gallery.group-weddings"]')).not.toBeNull();
  });

  it("links each group heading to that zone's own Gallery", () => {
    render(<MainGalleryPage {...both} />);
    expect(screen.getByRole("link", { name: "Open in Milestone Weddings" })).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur/gallery",
    );
    expect(screen.getByRole("link", { name: "Open in Weddings" })).toHaveAttribute(
      "href",
      "/weddings/gallery",
    );
  });

  it("renders the same service sections as each zone's own page, with zone-suffixed anchors", () => {
    const main = render(<MainGalleryPage {...both} />).container;
    const inGroup = (id: string) =>
      Array.from(main.querySelectorAll(`#${id} section[data-service]`));
    const own = (zone: "milestone" | "weddings", services: ResolvedGalleryService[]) =>
      render(<ZoneGalleryPage {...zoneProps(zone, services)} />).container;

    const ownMilestone = own("milestone", milestone);
    const ownWeddings = own("weddings", weddings);
    for (const [id, zoneContainer, zone] of [
      ["milestone-weddings", ownMilestone, "milestone"],
      ["weddings", ownWeddings, "weddings"],
    ] as const) {
      const grouped = inGroup(id);
      const alone = Array.from(zoneContainer.querySelectorAll("section[data-service]"));
      expect(grouped.map((s) => s.getAttribute("data-service"))).toEqual(
        alone.map((s) => s.getAttribute("data-service")),
      );
      expect(grouped.map((s) => s.id)).toEqual(alone.map((s) => `${s.id}-${zone}`));
      expect(grouped.map((s) => s.getAttribute("data-section"))).toEqual(
        alone.map((s) => s.getAttribute("data-section")),
      );
      // The same pictures and captions, drawn by the same component
      expect(grouped.map((s) => s.querySelector("ul")?.textContent)).toEqual(
        alone.map((s) => s.querySelector("ul")?.textContent),
      );
      expect(
        grouped.map((s) => s.querySelector("[data-frame]")?.getAttribute("data-frame")),
      ).toEqual(alone.map((s) => s.querySelector("[data-frame]")?.getAttribute("data-frame")));
    }
  });

  it("uses H3 for the service titles under the group headings, and every id once", () => {
    const { container } = render(<MainGalleryPage {...both} />);
    const h3 = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(h3).toEqual([
      "Hall and Decoration",
      "Pooja and Rituals",
      "Venue and Hall",
      "Catering",
      "Decoration and Stage",
    ]);
    const ids = Array.from(container.querySelectorAll("[id]")).map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has a sticky nav with the two group anchors, then the pills of the group in view", () => {
    render(<MainGalleryPage {...both} />);
    const nav = screen.getByRole("navigation", { name: "Gallery services" });
    expect(nav).toHaveAttribute("data-section", "z1.gallery.nav");
    const links = within(nav).getAllByRole("link");
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "#milestone-weddings",
      "#weddings",
      "#hall-and-decoration-milestone",
      "#pooja-and-rituals-milestone",
    ]);
    expect(links.slice(0, 2).map((a) => a.textContent)).toEqual(["Milestone Weddings", "Weddings"]);
  });

  it("says a group is being added when it has no visible service", () => {
    const { container } = render(
      <MainGalleryPage
        {...props([
          { zone: "milestone", services: milestone },
          { zone: "weddings", services: [] },
        ])}
      />,
    );
    expect(
      screen.getByText(
        "Our Weddings gallery is being added. Call or WhatsApp us to see photos and videos.",
      ),
    ).toBeInTheDocument();
    expect(container.querySelector('[data-section="z1.gallery.empty-weddings"]')).not.toBeNull();
    expect(
      screen.queryByText(/Our Milestone Weddings gallery is being added/),
    ).not.toBeInTheDocument();
    // The anchor is still there for the nav
    expect(container.querySelector("#weddings")).not.toBeNull();
  });

  it("says so for both groups when neither has anything", () => {
    const { container } = render(
      <MainGalleryPage
        {...props([
          { zone: "milestone", services: [] },
          { zone: "weddings", services: [] },
        ])}
      />,
    );
    expect(
      screen.getByText(
        "Our Milestone Weddings gallery is being added. Call or WhatsApp us to see photos and videos.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/Our Weddings gallery is being added/)).toBeInTheDocument();
    expect(container.querySelector('[aria-roledescription="carousel"]')).toBeNull();
  });
});

describe("scroll-spy", () => {
  const sections = [
    { id: "a", top: -400 },
    { id: "b", top: 60 },
    { id: "c", top: 900 },
  ];
  it("picks the last section whose top has reached the line under the sticky bars", () => {
    expect(pickActive(sections, 152)).toBe("b");
    expect(pickActive(sections, 20)).toBe("a");
    expect(pickActive(sections, 2000)).toBe("c");
  });
  it("picks the first section before any has reached the line, and nothing for no sections", () => {
    expect(
      pickActive(
        [
          { id: "x", top: 500 },
          { id: "y", top: 900 },
        ],
        152,
      ),
    ).toBe("x");
    expect(pickActive([], 152)).toBeUndefined();
  });
});
