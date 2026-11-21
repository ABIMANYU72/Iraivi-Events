import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  GalleryCarousel,
  type CarouselLabels,
  type CarouselSlide,
} from "@/components/gallery/GalleryCarousel";

vi.mock("next/navigation", () => ({ usePathname: () => "/weddings/gallery" }));

const labels: CarouselLabels = {
  previous: "Previous slide",
  next: "Next slide",
  pause: "Pause slideshow",
  play: "Play slideshow",
  slideOf: "{n} of {total}",
  video: "Video",
  sample: "Sample",
  open: "Open photo",
  playVideo: "Play video",
  close: "Close",
  lightboxPrevious: "Previous photo",
  lightboxNext: "Next photo",
  watchOnYoutube: "Watch on YouTube",
};

const photo = (n: number, patch: Partial<Extract<CarouselSlide, { kind: "photo" }>> = {}) =>
  ({
    kind: "photo",
    key: `p:${n}`,
    image: { src: `/images/p${n}.webp`, width: 800, height: 600 },
    alt: `Alt ${n}`,
    caption: `Caption ${n}`,
    sample: false,
    ...patch,
  }) as CarouselSlide;

const video = (patch: Partial<Extract<CarouselSlide, { kind: "video" }>> = {}) =>
  ({
    kind: "video",
    key: "v:1",
    youtubeId: "DEVFIXTUR21",
    title: "Stage walkthrough",
    portrait: false,
    caption: "Stage walkthrough",
    sample: false,
    ...patch,
  }) as CarouselSlide;

const five = [1, 2, 3, 4, 5].map((n) => photo(n));

type IOInstance = { callback: IntersectionObserverCallback; elements: Element[] };
let observers: IOInstance[] = [];

function mockEnvironment({ reduced = false }: { reduced?: boolean } = {}) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  observers = [];
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      instance: IOInstance;
      constructor(callback: IntersectionObserverCallback) {
        this.instance = { callback, elements: [] };
        observers.push(this.instance);
      }
      observe(element: Element) {
        this.instance.elements.push(element);
      }
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    },
  );
}

/** Tells the carousel it is on screen. */
function scrollIntoView() {
  act(() => {
    for (const instance of observers) {
      instance.callback(
        instance.elements.map((target) => ({ isIntersecting: true, target }) as never),
        {} as IntersectionObserver,
      );
    }
  });
}

function setup(slides: CarouselSlide[], props: { priority?: boolean } = {}) {
  return render(
    <GalleryCarousel
      title="Venue and Hall"
      slides={slides}
      frame="arch"
      fallback="sprig"
      labels={labels}
      {...props}
    />,
  );
}

const region = () => screen.getByRole("region", { name: "Venue and Hall" });
const centreLabel = () =>
  region().querySelector('li[data-role="centre"] > [role="group"]')?.getAttribute("aria-label");

beforeEach(() => mockEnvironment());
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("GalleryCarousel markup", () => {
  it("is a named carousel region with the centre slide and its two neighbours", () => {
    setup(five);
    expect(region()).toHaveAttribute("aria-roledescription", "carousel");
    const slides = region().querySelectorAll("li[data-k]");
    expect(slides).toHaveLength(5);
    expect(Array.from(slides).map((li) => li.getAttribute("data-role"))).toEqual([
      "hidden",
      "side",
      "centre",
      "side",
      "hidden",
    ]);
    // Three real slides, each "n of N"; the two further away are hidden from assistive technology
    const real = region().querySelectorAll('li > [role="group"]');
    expect(Array.from(real).map((li) => li.getAttribute("aria-label"))).toEqual([
      "5 of 5",
      "1 of 5",
      "2 of 5",
    ]);
    expect(region().querySelectorAll('li[aria-hidden="true"]')).toHaveLength(2);
  });

  it("draws only slides within two positions of the centre, however many items", () => {
    setup(Array.from({ length: 40 }, (_, i) => photo(i + 1)));
    expect(region().querySelectorAll("li[data-k]")).toHaveLength(5);
  });

  it("gives the slides their size and opacity from the first paint (the centre largest)", () => {
    setup(five);
    const style = (role: string) =>
      (region().querySelector(`li[data-role="${role}"]`) as HTMLElement).style;
    expect(Number(style("centre").getPropertyValue("--s"))).toBe(1);
    expect(Number(style("centre").getPropertyValue("--o"))).toBe(1);
    expect(Number(style("side").getPropertyValue("--s"))).toBeCloseTo(0.8, 5);
    expect(Number(style("side").getPropertyValue("--o"))).toBeCloseTo(0.65, 5);
    expect(Number(style("hidden").getPropertyValue("--o"))).toBe(0);
  });

  it("names each slide button after its photo or video, with the caption under it", () => {
    setup([photo(1), video()]);
    expect(screen.getAllByRole("button", { name: /^Open photo: Alt 1/ }).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Caption 1").length).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("button", { name: "Play video: Stage walkthrough" }).length,
    ).toBeGreaterThan(0);
  });

  it("shows the Basic or Premium level, the Video chip and the Sample badge", () => {
    setup([photo(1, { level: "Premium" }), video(), photo(3, { sample: true })]);
    expect(screen.getAllByText("Premium").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Video").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Sample").length).toBeGreaterThan(0);
  });

  it("carries the zone frame", () => {
    setup(five);
    expect(region()).toHaveAttribute("data-frame", "arch");
  });

  it("loads only the centre slide of the first carousel eagerly", () => {
    setup(five, { priority: true });
    const loading = (role: string) =>
      region().querySelector(`li[data-role="${role}"] img`)?.getAttribute("loading");
    expect(loading("centre")).toBe("eager");
    expect(loading("side")).toBe("lazy");
    expect(loading("hidden")).toBe("lazy");
  });

  it("loads everything lazily when it is not the first carousel", () => {
    setup(five);
    expect(region().querySelector('li[data-role="centre"] img')?.getAttribute("loading")).toBe(
      "lazy",
    );
  });
});

describe("small counts", () => {
  it("one item: a single centred slide, no controls, no n of N", () => {
    setup([photo(1)]);
    expect(region().querySelectorAll("li[data-k]")).toHaveLength(1);
    expect(screen.queryByRole("button", { name: "Next slide" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Pause slideshow" })).not.toBeInTheDocument();
    expect(centreLabel()).toBeNull();
    fireEvent.keyDown(region(), { key: "ArrowRight" });
    expect(region().querySelector("li[data-k]")?.getAttribute("data-k")).toBe("0");
  });

  it("two items: they repeat, and the repeated slide is hidden from assistive technology", () => {
    setup([photo(1), photo(2)]);
    expect(region().querySelectorAll("li[data-k]")).toHaveLength(5);
    expect(region().querySelectorAll('li[data-role="clone"]')).toHaveLength(1);
    expect(region().querySelector('li[data-role="clone"]')).toHaveAttribute("aria-hidden", "true");
    expect(region().querySelectorAll('li > [role="group"]')).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Next slide" })).toBeInTheDocument();
  });

  it("three items: each is real exactly once", () => {
    setup([photo(1), photo(2), photo(3)]);
    const labelsSeen = Array.from(region().querySelectorAll('li > [role="group"]')).map((li) =>
      li.getAttribute("aria-label"),
    );
    expect(labelsSeen.sort()).toEqual(["1 of 3", "2 of 3", "3 of 3"]);
  });
});

describe("controls and keys (reduced motion: instant)", () => {
  beforeEach(() => mockEnvironment({ reduced: true }));

  it("next and previous move the slides, round the loop", async () => {
    const user = userEvent.setup();
    setup(five);
    expect(centreLabel()).toBe("1 of 5");
    await user.click(screen.getByRole("button", { name: "Next slide" }));
    expect(centreLabel()).toBe("2 of 5");
    await user.click(screen.getByRole("button", { name: "Previous slide" }));
    await user.click(screen.getByRole("button", { name: "Previous slide" }));
    expect(centreLabel()).toBe("5 of 5");
  });

  it("the arrow keys move the slides while the carousel has focus", async () => {
    const user = userEvent.setup();
    setup(five);
    screen.getByRole("button", { name: "Next slide" }).focus();
    await user.keyboard("{ArrowRight}");
    expect(centreLabel()).toBe("2 of 5");
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(centreLabel()).toBe("5 of 5");
  });

  it("has no Pause button, because there is no autoplay to pause", () => {
    setup(five);
    expect(screen.queryByTestId("carousel-pause")).not.toBeInTheDocument();
  });

  it("does not follow the cursor", () => {
    setup(five);
    const viewport = region().querySelector("ul")!.parentElement!;
    fireEvent.pointerEnter(region(), { pointerType: "mouse" });
    fireEvent.pointerEnter(viewport, { pointerType: "mouse", clientX: 500 });
    fireEvent.pointerMove(viewport, { pointerType: "mouse", clientX: 100 });
    expect(region().querySelector("ul")?.getAttribute("data-pos")).toBe("0.000");
  });
});

describe("autoplay, pause and the pointer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  const track = () => region().querySelector("ul")!;
  const pos = () => Number(track().getAttribute("data-pos"));

  it("moves one slide after a second in the centre, once it is on screen", () => {
    setup(five);
    act(() => vi.advanceTimersByTime(5000));
    expect(pos()).toBe(0); // not on screen yet
    scrollIntoView();
    act(() => vi.advanceTimersByTime(999));
    expect(pos()).toBe(0);
    act(() => vi.advanceTimersByTime(1 + 700 + 50));
    expect(pos()).toBe(1);
    expect(centreLabel()).toBe("2 of 5");
  });

  it("keeps playing while a mouse merely hovers over it", () => {
    setup(five);
    scrollIntoView();
    fireEvent.pointerEnter(region(), { pointerType: "mouse" });
    fireEvent.pointerMove(track().parentElement!, { pointerType: "mouse", clientX: 100 });
    act(() => vi.advanceTimersByTime(1000 + 700 + 50));
    expect(pos()).toBe(1);
  });

  it("holds still during a two-finger swipe and resumes after the pointer leaves", () => {
    setup(five);
    scrollIntoView();
    const viewport = track().parentElement!;
    fireEvent.wheel(viewport, { deltaX: 1, deltaY: 0 });
    act(() => vi.advanceTimersByTime(4000));
    expect(Number.isInteger(pos())).toBe(true);
    const held = pos();
    fireEvent.pointerLeave(region(), { pointerType: "mouse" });
    act(() => vi.advanceTimersByTime(800 + 700 + 800));
    expect(pos()).toBeGreaterThan(held);
  });

  it("follows a two-finger swipe: left shows the next slides, right the previous; vertical scroll is ignored", () => {
    setup(five);
    scrollIntoView();
    const viewport = track().parentElement!;
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", { configurable: true, value: 400 });
    fireEvent.wheel(viewport, { deltaX: 0, deltaY: 120 });
    expect(pos()).toBe(0);
    fireEvent.wheel(viewport, { deltaX: 120, deltaY: 0 });
    expect(pos()).toBeGreaterThan(0);
    const after = pos();
    fireEvent.wheel(viewport, { deltaX: -300, deltaY: 0 });
    expect(pos()).toBeLessThan(after);
    // The track settles on a slide once the swipe stops
    act(() => vi.advanceTimersByTime(350 + 400 + 50));
    expect(Number.isInteger(pos())).toBe(true);
    delete (HTMLElement.prototype as { offsetWidth?: number }).offsetWidth;
  });

  it("the Pause button stops autoplay for good and Play starts it again", () => {
    setup(five);
    scrollIntoView();
    const pause = screen.getByRole("button", { name: "Pause slideshow" });
    expect(pause).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(pause);
    const play = screen.getByRole("button", { name: "Play slideshow" });
    expect(play).toHaveAttribute("aria-pressed", "true");
    // The pointer is on the button, then leaves: still paused
    fireEvent.pointerLeave(region(), { pointerType: "mouse" });
    act(() => vi.advanceTimersByTime(10_000));
    expect(pos()).toBe(0);
    fireEvent.click(play);
    act(() => vi.advanceTimersByTime(1000 + 700 + 100));
    expect(pos()).toBeGreaterThan(0);
  });

  it("stops while the tab is hidden", () => {
    setup(five);
    scrollIntoView();
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
      vi.advanceTimersByTime(5000);
    });
    expect(pos()).toBe(0);
    Object.defineProperty(document, "hidden", { configurable: true, value: false });
    act(() => {
      document.dispatchEvent(new Event("visibilitychange"));
      vi.advanceTimersByTime(1000 + 700 + 50);
    });
    expect(pos()).toBe(1);
  });

  it("does not autoplay while the lightbox is open", () => {
    setup(five);
    scrollIntoView();
    fireEvent.click(screen.getAllByRole("button", { name: /^Open photo: Alt 1/ })[0]!);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(6000));
    expect(pos()).toBe(0);
  });

  it("swipes on a touch screen and settles on a slide", () => {
    setup(five);
    scrollIntoView();
    const viewport = track().parentElement!;
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", { configurable: true, value: 400 });
    fireEvent.pointerDown(viewport, { pointerType: "touch", clientX: 300 });
    fireEvent.pointerMove(viewport, { pointerType: "touch", clientX: 100 });
    expect(pos()).toBeGreaterThan(0.4);
    fireEvent.pointerUp(viewport, { pointerType: "touch", clientX: 100 });
    act(() => vi.advanceTimersByTime(400 + 50));
    expect(pos()).toBe(1);
    // Autoplay stays off for about three seconds after the touch
    act(() => vi.advanceTimersByTime(2000));
    expect(pos()).toBe(1);
    delete (HTMLElement.prototype as { offsetWidth?: number }).offsetWidth;
  });
});

describe("opening a slide", () => {
  it("opens the lightbox at that item, and Esc closes it and returns focus to the slide", async () => {
    const user = userEvent.setup();
    setup(five);
    const slide = screen.getByRole("button", { name: /^Open photo: Alt 1/ });
    await user.click(slide);
    const dialog = screen.getByRole("dialog", { name: "Alt 1" });
    expect(within(dialog).getByTestId("lightbox-counter")).toHaveTextContent("1 / 5");
    await user.keyboard("{ArrowRight}");
    expect(within(dialog).getByTestId("lightbox-counter")).toHaveTextContent("2 / 5");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(slide).toHaveFocus();
  });

  it("opens at the item of a side slide when that one is clicked", async () => {
    const user = userEvent.setup();
    setup(five);
    await user.click(
      region().querySelector('li[data-role="side"][data-index="1"] button') as HTMLElement,
    );
    expect(screen.getByTestId("lightbox-counter")).toHaveTextContent("2 / 5");
  });

  it("opens a video slide as its cover with a play button, and loads nothing from YouTube first", async () => {
    const user = userEvent.setup();
    const { container } = setup([photo(1), video(), photo(3)]);
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.innerHTML).not.toMatch(/youtube|ytimg/);
    await user.click(region().querySelector('li[data-kind="video"] button') as HTMLElement);
    const dialog = screen.getByRole("dialog", { name: "Stage walkthrough" });
    expect(dialog.querySelector("iframe")).toBeNull();
    await user.click(within(dialog).getByRole("button", { name: "Play video: Stage walkthrough" }));
    expect(dialog.querySelector("iframe")?.getAttribute("src")).toContain(
      "youtube-nocookie.com/embed/DEVFIXTUR21",
    );
  });

  it("draws an ornamental panel for a video with no cover, and the cover image when there is one", () => {
    const { container, rerender } = setup([video()]);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("li svg")).not.toBeNull();
    rerender(
      <GalleryCarousel
        title="Venue and Hall"
        slides={[video({ cover: { src: "/c/cover.webp", width: 16, height: 9 } })]}
        frame="arch"
        fallback="sprig"
        labels={labels}
      />,
    );
    expect(container.querySelector("img")?.getAttribute("src")).toContain("cover.webp");
  });

  it("does not open when a swipe ended on the slide", () => {
    setup(five);
    const viewport = region().querySelector("ul")!.parentElement!;
    const button = screen.getByRole("button", { name: /^Open photo: Alt 1/ });
    fireEvent.pointerDown(viewport, { pointerType: "touch", clientX: 300 });
    fireEvent.pointerMove(viewport, { pointerType: "touch", clientX: 200 });
    fireEvent.pointerUp(viewport, { pointerType: "touch", clientX: 200 });
    fireEvent.click(button);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
