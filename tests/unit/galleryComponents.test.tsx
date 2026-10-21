import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { AlbumCard, type AlbumCardData } from "@/components/gallery/AlbumCard";
import { GalleryIndexView } from "@/components/gallery/GalleryIndexView";
import { Lightbox, type LightboxPhoto } from "@/components/gallery/Lightbox";
import { PhotoGrid } from "@/components/gallery/PhotoGrid";
import { zoneLooks } from "@/components/gallery/zones";
import type { ResolvedAlbum } from "@/lib/media/albums";

vi.mock("next/navigation", () => ({ usePathname: () => "/weddings/gallery" }));

const photos: LightboxPhoto[] = [1, 2, 3].map((n) => ({
  src: `/images/p${n}.webp`,
  width: 800,
  height: 600,
  alt: `Photo ${n} alt`,
  caption: `Caption ${n}`,
}));
const labels = {
  open: "Open photo",
  close: "Close",
  previous: "Previous photo",
  next: "Next photo",
};

function Harness({ start = 0, onClose }: { start?: number; onClose?: () => void }) {
  const [index, setIndex] = useState(start);
  return (
    <Lightbox
      photos={photos}
      index={index}
      labels={labels}
      onIndexChange={setIndex}
      onClose={onClose ?? (() => undefined)}
    />
  );
}

describe("Lightbox", () => {
  it("shows the photo, its caption and a counter, and puts focus inside", () => {
    render(<Harness />);
    expect(screen.getByRole("dialog", { name: "Photo 1 alt" })).toBeInTheDocument();
    expect(screen.getByText("Caption 1")).toBeInTheDocument();
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
  });

  it("moves with the arrow keys and wraps round", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.keyboard("{ArrowRight}");
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("2 / 3");
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("3 / 3");
    expect(screen.getByRole("dialog", { name: "Photo 3 alt" })).toBeInTheDocument();
  });

  it("moves with the buttons", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Next photo" }));
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("2 / 3");
    await user.click(screen.getByRole("button", { name: "Previous photo" }));
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
  });

  it("closes on Escape and on the close button", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<Harness onClose={onClose} />);
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("keeps Tab inside the viewer", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    const close = screen.getByRole("button", { name: "Close" });
    const next = screen.getByRole("button", { name: "Next photo" });
    next.focus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab({ shift: true });
    expect(next).toHaveFocus();
  });

  it("swipes on a touch screen", () => {
    render(<Harness />);
    const figure = screen.getByRole("dialog").querySelector("figure")!;
    fireEvent.pointerDown(figure, { pointerType: "touch", clientX: 300 });
    fireEvent.pointerUp(figure, { pointerType: "touch", clientX: 120 });
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("2 / 3");
    fireEvent.pointerDown(figure, { pointerType: "touch", clientX: 100 });
    fireEvent.pointerUp(figure, { pointerType: "touch", clientX: 300 });
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
    // A short drag is not a swipe
    fireEvent.pointerDown(figure, { pointerType: "touch", clientX: 100 });
    fireEvent.pointerUp(figure, { pointerType: "touch", clientX: 120 });
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 3");
  });

  it("fetches the next photo ahead of time, hidden from assistive technology", () => {
    render(<Harness />);
    const preload = screen.getByRole("dialog").querySelector('[aria-hidden="true"] img');
    expect(preload).not.toBeNull();
    expect(preload?.getAttribute("src")).toContain("p2.webp");
  });

  it("has no previous and next buttons for a single photo", () => {
    render(
      <Lightbox
        photos={photos.slice(0, 1)}
        index={0}
        labels={labels}
        onIndexChange={() => undefined}
        onClose={() => undefined}
      />,
    );
    expect(screen.queryByRole("button", { name: "Next photo" })).not.toBeInTheDocument();
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("1 / 1");
  });
});

describe("PhotoGrid", () => {
  it("opens a photo from its thumbnail, and gives focus back to it on close", async () => {
    const user = userEvent.setup();
    render(<PhotoGrid photos={photos} labels={labels} />);
    const thumb = screen.getByRole("button", { name: "Open photo: Photo 2 alt" });
    await user.click(thumb);
    expect(screen.getByRole("dialog", { name: "Photo 2 alt" })).toBeInTheDocument();
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("2 / 3");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(thumb).toHaveFocus();
  });

  it("gives each thumbnail its real ratio and loads only the first row eagerly", () => {
    render(
      <PhotoGrid
        photos={[...photos, ...photos.map((p) => ({ ...p, src: `${p.src}?b` }))]}
        labels={labels}
        eagerCount={2}
      />,
    );
    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toHaveStyle({ aspectRatio: "800 / 600" });
    const loading = buttons.map((b) => b.querySelector("img")?.getAttribute("loading"));
    expect(loading.slice(0, 2)).not.toContain("lazy");
    expect(loading.slice(2)).toEqual(["lazy", "lazy", "lazy", "lazy"]);
  });

  it("shows captions under the thumbnails and renders nothing for no photos", () => {
    const { container, rerender } = render(<PhotoGrid photos={photos} labels={labels} />);
    expect(screen.getByText("Caption 3")).toBeInTheDocument();
    rerender(<PhotoGrid photos={[]} labels={labels} />);
    expect(container).toBeEmptyDOMElement();
  });
});

const card: AlbumCardData = {
  slug: "a",
  href: "/weddings/gallery/a",
  title: "Garland and rings",
  eventType: "Wedding",
  date: "May 2026",
  cover: { src: "/images/c.webp", width: 1200, height: 800 },
  photos: 12,
  videos: 2,
  project: true,
  sample: false,
};
const cardLabels = {
  photoCount: "12 photos",
  videoCount: "2 videos",
  project: "Project",
  sample: "Sample",
};

describe("AlbumCard", () => {
  it("is one link to the album with title, event type, date and counters", () => {
    render(<AlbumCard album={card} labels={cardLabels} look={zoneLooks.weddings} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/weddings/gallery/a");
    expect(within(link).getByRole("heading", { name: "Garland and rings" })).toBeInTheDocument();
    expect(link).toHaveTextContent("Wedding · May 2026");
    expect(link).toHaveTextContent("12 photos");
    expect(link).toHaveTextContent("2 videos");
    expect(link).toHaveTextContent("Project");
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("hides what is not there: no project badge, no videos counter", () => {
    render(
      <AlbumCard
        album={{ ...card, project: false, videos: 0 }}
        labels={cardLabels}
        look={zoneLooks.milestone}
      />,
    );
    expect(screen.queryByText("Project")).not.toBeInTheDocument();
    expect(screen.queryByText("2 videos")).not.toBeInTheDocument();
  });

  it("shows a Sample badge for samples", () => {
    render(
      <AlbumCard album={{ ...card, sample: true }} labels={cardLabels} look={zoneLooks.main} />,
    );
    expect(screen.getByText("Sample")).toBeInTheDocument();
  });

  it("draws an ornamental panel, not an image, when there is no cover", () => {
    const { container } = render(
      <AlbumCard
        album={{ ...card, cover: undefined }}
        labels={cardLabels}
        look={zoneLooks.weddings}
      />,
    );
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("carries the zone frame", () => {
    const { container, rerender } = render(
      <AlbumCard album={card} labels={cardLabels} look={zoneLooks.weddings} />,
    );
    expect(container.querySelector("article")).toHaveAttribute("data-frame", "arch");
    rerender(<AlbumCard album={card} labels={cardLabels} look={zoneLooks.milestone} />);
    expect(container.querySelector("article")).toHaveAttribute("data-frame", "scallop");
    rerender(<AlbumCard album={card} labels={cardLabels} look={zoneLooks.main} />);
    expect(container.querySelector("article")).toHaveAttribute("data-frame", "rounded");
  });
});

const sections = {
  hero: "z3.gallery.hero",
  filter: "z3.gallery.filter",
  grid: "z3.gallery.grid",
  empty: "z3.gallery.empty",
};
const album = (patch: Partial<ResolvedAlbum> = {}): ResolvedAlbum => ({
  slug: "a",
  zone: "weddings",
  title: { en: "Album A" },
  eventType: { en: "Wedding" },
  summary: { en: "S" },
  photos: [{ file: "1.webp", src: "/p.webp", width: 4, height: 3, alt: "x" }],
  videos: [],
  consentGiven: true,
  isSample: false,
  ...patch,
});

describe("GalleryIndexView", () => {
  const base = { zone: "weddings" as const, intro: { en: "Intro text" }, sections };

  it("shows the empty state with Call and WhatsApp, and no filters, when there are no albums", () => {
    const { container } = render(
      <GalleryIndexView {...base} albums={[]} query={{ type: "all", event: "all", zone: "all" }} />,
    );
    expect(
      screen.getByText("Our gallery is being added. Call or WhatsApp us to see photos and videos."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Call Now" })).toHaveAttribute(
      "href",
      expect.stringMatching(/^tel:/),
    );
    expect(screen.getByRole("link", { name: "WhatsApp us" })).toBeInTheDocument();
    expect(container.querySelector('[data-section="z3.gallery.filter"]')).toBeNull();
    expect(screen.getByRole("heading", { level: 1, name: "Gallery" })).toBeInTheDocument();
  });

  it("lists album cards as links to their album pages, newest filters in the URL", () => {
    render(
      <GalleryIndexView
        {...base}
        albums={[
          album(),
          album({ slug: "b", title: { en: "Album B" }, eventType: { en: "Engagement" } }),
        ]}
        query={{ type: "all", event: "all", zone: "all" }}
      />,
    );
    expect(screen.getByRole("link", { name: /Album A/ })).toHaveAttribute(
      "href",
      "/weddings/gallery/a",
    );
    const filters = screen.getByRole("navigation", { name: "Show photos or videos" });
    expect(within(filters).getByRole("link", { name: "Videos" })).toHaveAttribute(
      "href",
      "/weddings/gallery?type=videos",
    );
    const events = screen.getByRole("navigation", { name: "Show one kind of celebration" });
    expect(within(events).getByRole("link", { name: "Engagement" })).toHaveAttribute(
      "href",
      "/weddings/gallery?event=engagement",
    );
  });

  it("keeps the other filter when one changes", () => {
    render(
      <GalleryIndexView
        {...base}
        albums={[album(), album({ slug: "b", eventType: { en: "Engagement" } })]}
        query={{ type: "videos", event: "all", zone: "all" }}
      />,
    );
    const events = screen.getByRole("navigation", { name: "Show one kind of celebration" });
    expect(within(events).getByRole("link", { name: "Engagement" })).toHaveAttribute(
      "href",
      "/weddings/gallery?type=videos&event=engagement",
    );
  });

  it("explains when the filters match nothing, with a way back", () => {
    render(
      <GalleryIndexView
        {...base}
        albums={[album()]}
        query={{ type: "videos", event: "all", zone: "all" }}
      />,
    );
    expect(screen.getByText("No albums match these filters.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Show everything" })).toHaveAttribute(
      "href",
      "/weddings/gallery",
    );
  });

  it("gives Zone 1 the service filter and links each card to the zone that owns the album", () => {
    render(
      <GalleryIndexView
        zone="main"
        intro={{ en: "Intro text" }}
        sections={{ ...sections, hero: "z1.gallery.hero" }}
        albums={[album({ zone: "milestone", slug: "m" }), album()]}
        query={{ type: "all", event: "all", zone: "all" }}
      />,
    );
    const service = screen.getByRole("navigation", { name: "Show one service" });
    expect(
      within(service)
        .getAllByRole("link")
        .map((l) => l.textContent),
    ).toEqual(["All", "Milestone Weddings", "Weddings"]);
    const hrefs = screen
      .getAllByRole("link")
      .map((l) => l.getAttribute("href"))
      .filter((h) => h?.includes("/gallery/"));
    expect(hrefs).toEqual(["/60th-wedding-thirukkadaiyur/gallery/m", "/weddings/gallery/a"]);
  });
});
