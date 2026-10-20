import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { GalleryTabs } from "@/components/milestone/GalleryTabs";
import { Gallery } from "@/components/ui/Gallery";
import type { CaseStudy } from "@/content/case-studies/types";
import { basicGallery, premiumGallery } from "@/content/milestone/gallery";
import { getMilestoneCaseStudies } from "@/lib/caseStudies";
import { buildGalleryItems, type ManifestImage } from "@/lib/milestoneImages";

const tabs = [
  { id: "basic", label: "Basic Service Ceremonies", panel: <p>Basic panel</p> },
  { id: "premium", label: "Premium Service Ceremonies", panel: <p>Premium panel</p> },
];

beforeEach(() => {
  window.history.replaceState(null, "", "/60th-wedding-thirukkadaiyur/ourworks");
});

describe("GalleryTabs", () => {
  it("is an accessible tablist with one selected tab and a visible panel", () => {
    render(<GalleryTabs tabs={tabs} initialId="basic" label="Galleries" />);
    expect(screen.getByRole("tablist", { name: "Galleries" })).toBeInTheDocument();
    const basic = screen.getByRole("tab", { name: "Basic Service Ceremonies" });
    const premium = screen.getByRole("tab", { name: "Premium Service Ceremonies" });
    expect(basic).toHaveAttribute("aria-selected", "true");
    expect(basic).toHaveAttribute("tabindex", "0");
    expect(premium).toHaveAttribute("aria-selected", "false");
    expect(premium).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("tabpanel", { name: "Basic Service Ceremonies" })).toBeVisible();
    expect(screen.queryByText("Premium panel")).not.toBeVisible();
  });

  it("opens the tab given by initialId (deep link ?service=premium)", () => {
    render(<GalleryTabs tabs={tabs} initialId="premium" label="Galleries" />);
    expect(screen.getByRole("tab", { name: "Premium Service Ceremonies" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Premium panel")).toBeVisible();
  });

  it("falls back to the first tab for an unknown id", () => {
    render(<GalleryTabs tabs={tabs} initialId="nonsense" label="Galleries" />);
    expect(screen.getByRole("tab", { name: "Basic Service Ceremonies" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("switches with arrow keys, Home and End, and keeps the URL in sync", async () => {
    const user = userEvent.setup();
    render(<GalleryTabs tabs={tabs} initialId="basic" label="Galleries" />);
    screen.getByRole("tab", { name: "Basic Service Ceremonies" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Premium Service Ceremonies" })).toHaveFocus();
    expect(screen.getByText("Premium panel")).toBeVisible();
    expect(window.location.search).toBe("?service=premium");
    expect(window.location.hash).toBe("#gallery");
    await user.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Basic Service Ceremonies" })).toHaveFocus();
    expect(window.location.search).toBe("?service=basic");
    await user.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Premium Service Ceremonies" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("switches on click", async () => {
    const user = userEvent.setup();
    render(<GalleryTabs tabs={tabs} initialId="basic" label="Galleries" />);
    await user.click(screen.getByRole("tab", { name: "Premium Service Ceremonies" }));
    expect(screen.getByText("Premium panel")).toBeVisible();
  });
});

describe("Gallery captions and eager loading", () => {
  const labels = { open: "View larger image", close: "Close", previous: "Prev", next: "Next" };
  const images = Array.from({ length: 6 }, (_, i) => ({
    src: `/images/milestone/gallery/basic/0${i + 1}.webp`,
    alt: `Basic service ceremony: Caption ${i + 1}`,
    caption: `Caption ${i + 1}`,
  }));

  it("shows a visible caption under each thumbnail", () => {
    render(<Gallery images={images} labels={labels} eagerCount={4} />);
    for (let i = 1; i <= 6; i += 1) {
      expect(screen.getByText(`Caption ${i}`)).toBeInTheDocument();
    }
  });

  it("loads the first row eagerly and the rest lazily", () => {
    const { container } = render(<Gallery images={images} labels={labels} eagerCount={4} />);
    const loading = Array.from(container.querySelectorAll("img")).map((img) =>
      img.getAttribute("loading"),
    );
    expect(loading).toEqual(["eager", "eager", "eager", "eager", "lazy", "lazy"]);
  });

  it("opens the lightbox with the caption, traps focus and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<Gallery images={images} labels={labels} />);
    await user.click(
      screen.getByRole("button", { name: "View larger image: Basic service ceremony: Caption 1" }),
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveTextContent("Caption 1");
    for (let i = 0; i < 6; i += 1) await user.tab();
    expect(dialog.contains(document.activeElement)).toBe(true);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("buildGalleryItems()", () => {
  const source: Record<string, ManifestImage> = {
    "gallery/basic/01.webp": {
      src: "/images/milestone/gallery/basic/01.webp",
      width: 10,
      height: 10,
    },
  };

  it("builds alt text from the level prefix and caption, skipping missing images", () => {
    const items = buildGalleryItems(
      [
        { file: "gallery/basic/01.webp", caption: "Pooja Arrangement" },
        { file: "gallery/basic/02.webp", caption: "Missing" },
      ],
      "Basic service ceremony",
      source,
    );
    expect(items).toEqual([
      {
        src: "/images/milestone/gallery/basic/01.webp",
        alt: "Basic service ceremony: Pooja Arrangement",
        caption: "Pooja Arrangement",
      },
    ]);
  });

  it("maps the real gallery files that exist in the manifest", () => {
    const basic = buildGalleryItems(
      basicGallery.map((e) => ({ file: e.file, caption: e.caption.en })),
      "Basic service ceremony",
    );
    const premium = buildGalleryItems(
      premiumGallery.map((e) => ({ file: e.file, caption: e.caption.en })),
      "Premium service ceremony",
    );
    expect(basic.length).toBeGreaterThan(0);
    expect(premium.length).toBeGreaterThan(0);
    expect(basic[0]?.alt).toBe("Basic service ceremony: Pooja Arrangement");
  });
});

describe("getMilestoneCaseStudies()", () => {
  const study = (overrides: Partial<CaseStudy>): CaseStudy => ({
    slug: "s",
    title: { en: "T" },
    zone: "milestone",
    eventType: { en: "E" },
    summary: { en: "S" },
    challenge: { en: "C" },
    arrangements: [],
    outcome: { en: "O" },
    isSample: false,
    consentGiven: true,
    ...overrides,
  });
  const flags = { SHOW_SAMPLE_CONTENT: true };

  it("is empty with the current content (only Zone 1 samples exist)", () => {
    expect(getMilestoneCaseStudies()).toEqual([]);
  });

  it("returns only real, consented, milestone studies", () => {
    const list = [
      study({ slug: "real" }),
      study({ slug: "sample", isSample: true }),
      study({ slug: "private", consentGiven: false }),
      study({ slug: "wedding", zone: "weddings" }),
    ];
    expect(getMilestoneCaseStudies({ list, flags }).map((s) => s.slug)).toEqual(["real"]);
  });
});
