import { expect, test, type Page } from "@playwright/test";
import {
  carouselOf,
  onASlide,
  scrollThrough,
  stubYoutube,
  trackPosition,
  VIDEO_HOSTS,
  watchRequests,
  ZONE3,
} from "./helpers";

/**
 * The Gallery of Zone 3 with the dev fixtures on: the navbar link, the three-slide carousel, its
 * autoplay, the cursor and touch control, the controls, the lightbox and the video slides.
 * Fixtures: Venue and Hall has 5 photos, Decoration and Stage 3 photos and a landscape video,
 * Photography and Videography 3 photos and a portrait video, Guest Welcome 2 photos, On-the-day 1.
 */

test.use({ reducedMotion: "no-preference" });

const GALLERY = `${ZONE3}/gallery`;
const VENUE = "venue-and-hall";

const pauseOf = (page: Page, id: string) => page.locator(`#${id}`).getByTestId("carousel-pause");

/** Stops the autoplay (so a slide can be measured or clicked) and waits for it to come to rest. */
async function freeze(page: Page, id: string): Promise<number> {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  await pauseOf(page, id).click();
  await page.mouse.move(2, 2);
  return onASlide(page, id);
}

test.describe("navbar", () => {
  test("reads Home, About, Services, Celebrations, Gallery, Testimonials, Blog, FAQs with Gallery between Celebrations and Blog", async ({
    page,
    isMobile,
  }) => {
    await page.goto(GALLERY);
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      const menu = page.getByRole("dialog").getByRole("navigation");
      await expect(menu.getByRole("link")).toHaveText([
        "Home",
        "About",
        "Services",
        "Celebrations",
        "Gallery",
        "Testimonials",
        "Blog",
        "FAQs",
      ]);
      await expect(menu.getByRole("link", { name: "Gallery" })).toHaveAttribute("href", GALLERY);
    } else {
      const links = page.getByRole("banner").getByRole("navigation", { name: "Main navigation" });
      await expect(links.getByRole("link")).toHaveText([
        "Home",
        "About",
        "Services",
        "Celebrations",
        "Gallery",
        "Testimonials",
        "Blog",
        "FAQs",
      ]);
      await expect(links.getByRole("link", { name: "Gallery" })).toHaveAttribute("href", GALLERY);
    }
  });

  for (const width of [1280, 1366, 1440]) {
    test(`at ${width}px the navbar stays on one line and nothing overflows`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "desktop widths");
      await page.setViewportSize({ width, height: 900 });
      await page.goto(GALLERY);
      const header = page.getByRole("banner");
      const links = await header
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link")
        .evaluateAll((els) =>
          els.map((el) => {
            const box = el.getBoundingClientRect();
            return { top: box.top, bottom: box.bottom, right: box.right };
          }),
        );
      expect(links).toHaveLength(8);
      for (const link of links) expect(Math.abs(link.top - links[0]!.top)).toBeLessThan(3);
      const buttons = await header.locator("a[data-cta]").evaluateAll((els) =>
        els
          .map((el) => el.getBoundingClientRect())
          .map((b) => ({
            top: b.top,
            height: b.height,
            right: b.right,
          })),
      );
      expect(buttons.length).toBeGreaterThanOrEqual(1);
      for (const button of buttons) {
        expect(button.height).toBeLessThan(60);
        expect(Math.abs(button.top - buttons[0]!.top)).toBeLessThan(20);
        expect(button.right).toBeLessThanOrEqual(width);
      }
      expect(await header.evaluate((el) => el.getBoundingClientRect().height)).toBeLessThan(100);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true);
    });
  }
});

test.describe("page layout", () => {
  test("has the hero, a sticky nav of the six services and a section each, in order", async ({
    page,
  }) => {
    await page.goto(GALLERY);
    await expect(page.getByRole("heading", { level: 1, name: "Gallery" })).toBeVisible();
    await expect(
      page.getByText(
        "Photos and videos from the weddings, engagements and receptions we have planned.",
      ),
    ).toBeVisible();
    const nav = page.getByRole("navigation", { name: "Gallery services" });
    await expect(nav.getByRole("link")).toHaveText([
      "Venue and Hall",
      "Decoration and Stage",
      "Catering",
      "Photography and Videography",
      "Guest Welcome and Stay",
      "On-the-day Coordination",
    ]);
    const ids = await page
      .locator("section[data-service]")
      .evaluateAll((els) => els.map((e) => e.id));
    expect(ids).toEqual([
      "venue-and-hall",
      "decoration-and-stage",
      "catering",
      "photography-and-videography",
      "guest-welcome-and-stay",
      "on-the-day-coordination",
    ]);
    // Each service has its title as an H2 and a named carousel
    await expect(page.getByRole("heading", { level: 2, name: "Catering" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Catering" })).toHaveAttribute(
      "aria-roledescription",
      "carousel",
    );
  });

  test("the section backgrounds alternate", async ({ page }) => {
    await page.goto(GALLERY);
    const colours = await page
      .locator("section[data-service]")
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).backgroundColor));
    expect(colours[0]).not.toBe(colours[1]);
    expect(colours[0]).toBe(colours[2]);
    expect(colours[1]).toBe(colours[3]);
  });

  test("the shared CTA banner sits above the footer, as on every page", async ({ page }) => {
    await page.goto(GALLERY);
    await expect(page.getByRole("link", { name: "Book a Free Enquiry Call" })).toBeVisible();
  });

  test("the nav highlights the section in view and its underline slides", async ({
    page,
    isMobile,
  }) => {
    await page.goto(GALLERY);
    const nav = page.getByRole("navigation", { name: "Gallery services" });
    const underline = nav.locator("li[aria-hidden]");
    await expect(nav.getByRole("link", { name: "Venue and Hall" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    const before = await underline.evaluate((el) => (el as HTMLElement).style.transform);
    await nav.getByRole("link", { name: "Catering" }).click();
    await expect(page).toHaveURL(/#catering$/);
    await expect(nav.getByRole("link", { name: "Catering" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    await expect(nav.getByRole("link", { name: "Venue and Hall" })).not.toHaveAttribute(
      "aria-current",
      "location",
    );
    expect(await underline.evaluate((el) => (el as HTMLElement).style.transform)).not.toBe(before);
    // The section is not hidden behind the sticky bars
    const top = await page.locator("#catering").evaluate((el) => el.getBoundingClientRect().top);
    const bars = await nav.evaluate((el) => el.getBoundingClientRect().bottom);
    expect(top).toBeGreaterThanOrEqual(bars - 2);
    if (isMobile) {
      // The row of pills scrolls sideways, and the last pill can be reached
      expect(await nav.locator("ul").evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
      await nav.getByRole("link", { name: "On-the-day Coordination" }).click();
      await expect(nav.getByRole("link", { name: "On-the-day Coordination" })).toBeInViewport();
    }
  });
});

test.describe("three slides", () => {
  test("the centre slide is the largest and its two neighbours are smaller and dimmer", async ({
    page,
    isMobile,
  }) => {
    await page.goto(GALLERY);
    await freeze(page, VENUE);
    const carousel = carouselOf(page, VENUE);
    const info = await carousel.evaluate((root) => {
      const read = (li: Element) => {
        const frame = li.querySelector("[data-frame-box]")!.getBoundingClientRect();
        return {
          role: li.getAttribute("data-role"),
          width: frame.width,
          x: frame.x,
          centre: frame.x + frame.width / 2,
          opacity: Number(getComputedStyle(li).opacity),
        };
      };
      return Array.from(root.querySelectorAll("li[data-k]")).map(read);
    });
    const by = (role: string) => info.filter((slide) => slide.role === role);
    const centre = by("centre")[0]!;
    const [left, right] = by("side") as [(typeof info)[number], (typeof info)[number]];
    const viewport = page.viewportSize()!;
    // Three slides are visible: the others are fully transparent
    expect(info.filter((slide) => slide.opacity > 0.3)).toHaveLength(3);
    for (const hidden of by("hidden")) expect(hidden.opacity).toBe(0);
    expect(centre.opacity).toBeCloseTo(1, 1);
    expect(left.opacity).toBeCloseTo(0.65, 1);
    expect(right.opacity).toBeCloseTo(0.65, 1);
    // The centre is the largest, the sides about 0.8 of it
    expect(left.width / centre.width).toBeCloseTo(0.8, 1);
    expect(right.width / centre.width).toBeCloseTo(0.8, 1);
    expect(centre.centre).toBeCloseTo(viewport.width / 2, -1);
    expect(left.centre).toBeLessThan(centre.centre);
    expect(right.centre).toBeGreaterThan(centre.centre);
    if (isMobile) {
      // The centre slide is about 74vw wide and the neighbours peek in at the edges
      expect(centre.width).toBeGreaterThan(viewport.width * 0.7);
      expect(centre.width).toBeLessThan(viewport.width * 0.78);
      expect(right.x).toBeLessThan(viewport.width);
      expect(right.x + right.width).toBeGreaterThan(viewport.width);
      expect(left.x).toBeLessThan(0);
      expect(left.x + left.width).toBeGreaterThan(0);
    } else {
      expect(centre.width).toBeGreaterThan(400);
      expect(left.x).toBeGreaterThanOrEqual(0);
      expect(right.x + right.width).toBeLessThanOrEqual(viewport.width);
    }
  });

  test("every picture is a 4:3 crop, even a portrait video cover", async ({ page }) => {
    await page.goto(GALLERY);
    await page.locator("#photography-and-videography").scrollIntoViewIfNeeded();
    const ratios = await page
      .locator("#photography-and-videography [data-frame-box]")
      .evaluateAll((els) =>
        els.map((el) => {
          const box = el.getBoundingClientRect();
          return box.width / box.height;
        }),
      );
    for (const ratio of ratios) expect(ratio).toBeCloseTo(4 / 3, 1);
  });

  test("a service with one item shows one centred slide and no controls", async ({ page }) => {
    await page.goto(GALLERY);
    const section = page.locator("#on-the-day-coordination");
    await section.scrollIntoViewIfNeeded();
    await expect(section.locator("li[data-k]")).toHaveCount(1);
    await expect(section.getByRole("button", { name: "Next slide" })).toHaveCount(0);
    await expect(section.getByTestId("carousel-pause")).toHaveCount(0);
    const viewport = page.viewportSize()!;
    const box = (await section.locator("[data-frame-box]").boundingBox())!;
    expect(box.x + box.width / 2).toBeCloseTo(viewport.width / 2, -1);
    expect(await trackPosition(page, "on-the-day-coordination")).toBe(0);
  });

  test("a service with two items loops them", async ({ page }) => {
    await page.goto(GALLERY);
    const section = page.locator("#guest-welcome-and-stay");
    await section.scrollIntoViewIfNeeded();
    await expect(section.locator('li[data-role="clone"]')).toHaveCount(1);
    const seen = new Set<string>();
    for (let i = 0; i < 40 && seen.size < 2; i += 1) {
      seen.add((await section.locator('li[data-role="centre"]').getAttribute("data-index"))!);
      await page.waitForTimeout(200);
    }
    expect([...seen].sort()).toEqual(["0", "1"]);
  });
});

test.describe("autoplay", () => {
  test("the slides travel from right to left, one at a time, one second in the centre", async ({
    page,
  }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    // Sample the track and the x of the slide to the right of the centre every frame
    const samples = await page.evaluate(
      async ({ id }) => {
        const track = document.querySelector(`#${id} [data-testid="carousel-track"]`)!;
        const out: Array<{ t: number; pos: number; x: number }> = [];
        const start = performance.now();
        while (performance.now() - start < 6500) {
          const k = Math.round(Number(track.getAttribute("data-pos"))) + 1;
          const frame = track.querySelector(`li[data-k="${k}"] [data-frame-box]`);
          out.push({
            t: performance.now() - start,
            pos: Number(track.getAttribute("data-pos")),
            x: frame ? frame.getBoundingClientRect().x : Number.NaN,
          });
          await new Promise((resolve) => requestAnimationFrame(resolve));
        }
        return out;
      },
      { id: VENUE },
    );
    // The position never goes back, and it passed at least three slides in 6.5 seconds
    for (let i = 1; i < samples.length; i += 1) {
      expect(samples[i]!.pos).toBeGreaterThanOrEqual(samples[i - 1]!.pos - 1e-6);
    }
    expect(samples.at(-1)!.pos).toBeGreaterThanOrEqual(3);
    // While it moves, the slide on the right travels to the left (its x goes down)
    let movingFrames = 0;
    for (let i = 1; i < samples.length; i += 1) {
      const a = samples[i - 1]!;
      const b = samples[i]!;
      if (b.pos > a.pos + 0.01 && Math.round(a.pos) === Math.round(b.pos)) {
        movingFrames += 1;
        expect(b.x).toBeLessThan(a.x);
      }
    }
    expect(movingFrames).toBeGreaterThan(10);
    // It rests on each slide for about a second (the first rest starts when it comes on screen)
    const rests: number[] = [];
    let restStart = samples[0]!.t;
    for (let i = 1; i < samples.length; i += 1) {
      const moved = Math.abs(samples[i]!.pos - samples[i - 1]!.pos) > 0.002;
      if (moved && samples[i - 1]!.t - restStart > 100) rests.push(samples[i - 1]!.t - restStart);
      if (moved) restStart = samples[i]!.t;
    }
    const later = rests.slice(1);
    expect(later.length).toBeGreaterThanOrEqual(2);
    for (const rest of later) {
      expect(rest).toBeGreaterThan(800);
      expect(rest).toBeLessThan(1500);
    }
  });

  test("a move takes about 700ms", async ({ page }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    const duration = await page.evaluate(async (id) => {
      const track = document.querySelector(`#${id} [data-testid="carousel-track"]`)!;
      const pos = () => Number(track.getAttribute("data-pos"));
      const wait = () => new Promise((resolve) => requestAnimationFrame(resolve));
      // Wait for a rest on a slide, then time the move that follows
      while (!Number.isInteger(pos())) await wait();
      const rest = pos();
      while (pos() === rest) await wait();
      const began = performance.now();
      while (pos() < rest + 1 - 1e-6) await wait();
      return performance.now() - began;
    }, VENUE);
    expect(duration).toBeGreaterThan(550);
    expect(duration).toBeLessThan(950);
  });

  test("it is not running while the carousel is off screen", async ({ page }) => {
    await page.goto(GALLERY);
    await page.waitForTimeout(3500);
    expect(await trackPosition(page, "on-the-day-coordination")).toBe(0);
    expect(await trackPosition(page, "catering")).toBe(0);
  });
});

test.describe("cursor control", () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(isMobile, "the cursor is a desktop control");
  });

  async function viewportOf(page: Page, id: string) {
    const box = (await page
      .locator(`#${id} [data-testid="carousel-track"]`)
      .locator("..")
      .boundingBox())!;
    return { x: box.x + box.width / 2, y: box.y + box.height / 2, width: box.width };
  }

  test("hovering stops the autoplay: the track does not move for two seconds", async ({ page }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    const middle = await viewportOf(page, VENUE);
    await page.mouse.move(middle.x, middle.y);
    const resting = await onASlide(page, VENUE);
    await page.waitForTimeout(2200);
    expect(await trackPosition(page, VENUE)).toBe(resting);
  });

  test("moving the cursor left moves the slides left (next), right moves them right (previous)", async ({
    page,
  }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    const middle = await viewportOf(page, VENUE);
    await page.mouse.move(middle.x, middle.y);
    const start = await onASlide(page, VENUE);
    await page.mouse.move(middle.x - 160, middle.y, { steps: 12 });
    const afterLeft = await trackPosition(page, VENUE);
    expect(afterLeft).toBeGreaterThan(start + 0.2);
    await page.mouse.move(middle.x + 100, middle.y, { steps: 12 });
    const afterRight = await trackPosition(page, VENUE);
    expect(afterRight).toBeLessThan(afterLeft - 0.3);
    // Further right again goes behind where it started (the loop has no end)
    await page.mouse.move(middle.x + 400, middle.y, { steps: 20 });
    expect(await trackPosition(page, VENUE)).toBeLessThan(start - 0.5);
  });

  test("the track follows the cursor about 1.2 times as far", async ({ page }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    const middle = await viewportOf(page, VENUE);
    await page.mouse.move(middle.x, middle.y);
    const start = await onASlide(page, VENUE);
    const slideX = () =>
      page
        .locator(`#${VENUE} li[data-role="centre"] [data-frame-box]`)
        .evaluate((el) => el.getBoundingClientRect().x);
    const before = await slideX();
    await page.mouse.move(middle.x - 100, middle.y, { steps: 10 });
    const moved = before - (await slideX());
    expect(moved).toBeGreaterThan(100);
    expect(moved).toBeLessThan(140);
    expect(await trackPosition(page, VENUE)).toBeGreaterThan(start);
  });

  test("when the cursor stops, the track settles on a slide", async ({ page }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    const middle = await viewportOf(page, VENUE);
    await page.mouse.move(middle.x, middle.y);
    await onASlide(page, VENUE);
    await page.mouse.move(middle.x - 170, middle.y, { steps: 10 });
    expect(Number.isInteger(await trackPosition(page, VENUE))).toBe(false);
    const settled = await onASlide(page, VENUE);
    expect(Number.isInteger(settled)).toBe(true);
  });

  test("leaving the carousel resumes the autoplay", async ({ page }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    const middle = await viewportOf(page, VENUE);
    await page.mouse.move(middle.x, middle.y);
    const resting = await onASlide(page, VENUE);
    await page.waitForTimeout(1500);
    expect(await trackPosition(page, VENUE)).toBe(resting);
    // Leave (go to the top of the page, off the carousel)
    await page.mouse.move(middle.x, 5);
    await expect.poll(() => trackPosition(page, VENUE), { timeout: 6000 }).toBeGreaterThan(resting);
  });
});

test.describe("controls", () => {
  test("Previous and Next move one slide each, round the loop", async ({ page }) => {
    await page.goto(GALLERY);
    const start = await freeze(page, VENUE);
    const section = page.locator(`#${VENUE}`);
    await section.getByRole("button", { name: "Next slide" }).click();
    await expect.poll(() => trackPosition(page, VENUE)).toBe(start + 1);
    await section.getByRole("button", { name: "Previous slide" }).click();
    await section.getByRole("button", { name: "Previous slide" }).click();
    await expect.poll(() => trackPosition(page, VENUE)).toBe(start - 1);
  });

  test("the arrow keys move the slides when the carousel has focus", async ({ page }) => {
    await page.goto(GALLERY);
    const start = await freeze(page, VENUE);
    await page.locator(`#${VENUE}`).getByRole("button", { name: "Next slide" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => trackPosition(page, VENUE)).toBe(start + 1);
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect.poll(() => trackPosition(page, VENUE)).toBe(start - 1);
  });

  test("the Pause button stops the autoplay for good, Play starts it again", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "uses the pointer leaving");
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    const pause = pauseOf(page, VENUE);
    await expect(pause).toHaveAttribute("aria-label", "Pause slideshow");
    await pause.click();
    await expect(pause).toHaveAttribute("aria-label", "Play slideshow");
    await expect(pause).toHaveAttribute("aria-pressed", "true");
    await page.mouse.move(2, 2);
    const resting = await onASlide(page, VENUE);
    await page.waitForTimeout(3500);
    expect(await trackPosition(page, VENUE)).toBe(resting);
    await pause.click();
    await expect(pause).toHaveAttribute("aria-label", "Pause slideshow");
    await page.mouse.move(2, 2);
    await expect.poll(() => trackPosition(page, VENUE), { timeout: 6000 }).toBeGreaterThan(resting);
  });
});

test.describe("touch", () => {
  test("a swipe moves the slides, settles on one, and autoplay waits about three seconds", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "a touch screen");
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    const start = await freeze(page, VENUE);
    await pauseOf(page, VENUE).click(); // play again: the swipe should keep it off for a while
    await page.mouse.move(2, 2);
    const viewport = page.locator(`#${VENUE} [data-testid="carousel-track"]`).locator("..");
    await viewport.evaluate(async (el) => {
      const fire = (type: string, x: number) =>
        el.dispatchEvent(
          new PointerEvent(type, {
            pointerType: "touch",
            pointerId: 7,
            clientX: x,
            clientY: 300,
            bubbles: true,
          }),
        );
      fire("pointerdown", 300);
      for (let x = 300; x >= 100; x -= 25) {
        fire("pointermove", x);
        await new Promise((resolve) => setTimeout(resolve, 16));
      }
      fire("pointerup", 100);
    });
    const settled = await onASlide(page, VENUE);
    expect(settled).toBeGreaterThan(start);
    await page.waitForTimeout(2200);
    expect(await trackPosition(page, VENUE)).toBe(settled);
    await expect.poll(() => trackPosition(page, VENUE), { timeout: 6000 }).toBeGreaterThan(settled);
  });
});

test.describe("opening a slide", () => {
  test("a click opens the lightbox at that item, Escape closes it and focus returns", async ({
    page,
  }) => {
    await page.goto(GALLERY);
    await freeze(page, VENUE);
    const slide = page.locator(`#${VENUE} li[data-role="centre"] button`);
    const index = Number(
      await page.locator(`#${VENUE} li[data-role="centre"]`).getAttribute("data-index"),
    );
    await slide.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(page.getByTestId("lightbox-counter")).toHaveText(`${index + 1} / 5`);
    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("lightbox-counter")).toHaveText(`${((index + 1) % 5) + 1} / 5`);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(slide).toBeFocused();
  });

  test("the autoplay waits while the lightbox is open", async ({ page }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    await onASlide(page, VENUE);
    await page
      .locator(`#${VENUE} li[data-role="centre"] button`)
      .click({ force: true, position: { x: 20, y: 20 } });
    const open = await trackPosition(page, VENUE);
    await page.waitForTimeout(3000);
    expect(Math.abs((await trackPosition(page, VENUE)) - open)).toBeLessThan(1.01);
    await expect(page.getByRole("dialog")).toBeVisible();
  });
});

test.describe("video slides", () => {
  test("a video slide shows its cover with the red play button and a Video chip", async ({
    page,
  }) => {
    await page.goto(GALLERY);
    await freeze(page, "decoration-and-stage");
    const slide = page.locator('#decoration-and-stage li[data-kind="video"]').first();
    await expect(
      slide.getByRole("button", { name: "Play video: DEV FIXTURE stage walkthrough" }),
    ).toBeAttached();
    await expect(slide.locator("img")).toHaveCount(1);
    await expect(slide.locator("svg")).toHaveCount(1);
    await expect(slide.getByText("Video", { exact: true })).toBeAttached();
    const fill = await slide.locator("svg rect").evaluate((el) => getComputedStyle(el).fill);
    // The --color-video-play token
    expect(fill).toBe("rgb(211, 32, 26)");
  });

  test("nothing is requested from a video host before a play click", async ({ page }) => {
    const urls = watchRequests(page);
    await page.goto(GALLERY);
    await scrollThrough(page);
    await page.waitForLoadState("networkidle");
    expect(urls.filter((url) => VIDEO_HOSTS.test(new URL(url).hostname))).toEqual([]);
    await expect(page.locator("iframe")).toHaveCount(0);
  });

  test("a video slide opens the player as a cover, and YouTube loads only after the play click", async ({
    page,
  }) => {
    await stubYoutube(page);
    const urls = watchRequests(page);
    await page.goto(GALLERY);
    await freeze(page, "decoration-and-stage");
    // Open the video through its (side) slide
    await page
      .locator('#decoration-and-stage li[data-kind="video"] button')
      .first()
      .dispatchEvent("click");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("iframe")).toHaveCount(0);
    expect(urls.filter((url) => VIDEO_HOSTS.test(new URL(url).hostname))).toEqual([]);
    await dialog.getByRole("button", { name: /^Play video:/ }).click();
    await expect(dialog.locator("iframe")).toHaveAttribute(
      "src",
      /^https:\/\/www\.youtube-nocookie\.com\/embed\/DEVFIXTUR21\?autoplay=1/,
    );
  });

  test("a portrait video opens narrow, centred and 9:16 in the viewer", async ({ page }) => {
    await page.goto(GALLERY);
    await freeze(page, "photography-and-videography");
    await page
      .locator('#photography-and-videography li[data-kind="video"] button')
      .first()
      .dispatchEvent("click");
    const play = page.getByRole("dialog").getByRole("button", { name: /^Play video:/ });
    await expect(play).toBeVisible();
    const box = (await play.boundingBox())!;
    expect(box.height / box.width).toBeCloseTo(16 / 9, 1);
    expect(box.width).toBeLessThanOrEqual(330);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no autoplay, no cursor scrub, no Pause button", async ({ page, isMobile }) => {
    await page.goto(GALLERY);
    await page.locator(`#${VENUE}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(3500);
    expect(await trackPosition(page, VENUE)).toBe(0);
    await expect(pauseOf(page, VENUE)).toHaveCount(0);
    if (!isMobile) {
      const box = (await page
        .locator(`#${VENUE} [data-testid="carousel-track"]`)
        .locator("..")
        .boundingBox())!;
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.move(box.x + box.width / 2 - 200, box.y + box.height / 2, { steps: 10 });
      expect(await trackPosition(page, VENUE)).toBe(0);
    }
  });

  test("the buttons and arrow keys still work, moving instantly", async ({ page }) => {
    await page.goto(GALLERY);
    const section = page.locator(`#${VENUE}`);
    await section.scrollIntoViewIfNeeded();
    await section.getByRole("button", { name: "Next slide" }).click();
    // Never between two slides
    for (let i = 0; i < 5; i += 1) {
      expect(await trackPosition(page, VENUE)).toBe(1);
      await page.waitForTimeout(40);
    }
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => trackPosition(page, VENUE), { timeout: 1000 }).toBe(2);
    await page.keyboard.press("ArrowLeft");
    await expect.poll(() => trackPosition(page, VENUE), { timeout: 1000 }).toBe(1);
  });
});
