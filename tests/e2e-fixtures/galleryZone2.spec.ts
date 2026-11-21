import { expect, test, type Page } from "@playwright/test";
import {
  carouselOf,
  onASlide,
  scrollThrough,
  stubYoutube,
  trackPosition,
  VIDEO_HOSTS,
  watchRequests,
  ZONE2,
} from "./helpers";

/**
 * The Gallery of Zone 2 with the dev fixtures on. The real content is the 35 migrated photos; the
 * fixtures add a video to Pooja and Rituals and a whole Dining service (three photos and a
 * portrait video), so every kind of slide can be seen.
 */

test.use({ reducedMotion: "no-preference" });

const GALLERY = `${ZONE2}/gallery`;
const HALL = "hall-and-decoration";

async function freeze(page: Page, id: string): Promise<number> {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  await page.locator(`#${id}`).getByTestId("carousel-pause").click();
  await page.mouse.move(2, 2);
  return onASlide(page, id);
}

test("the navbar reads Home, About, Services, Celebrations, Gallery, Testimonials, Blog, FAQs", async ({
  page,
  isMobile,
}) => {
  await page.goto(GALLERY);
  const labels = [
    "Home",
    "About",
    "Services",
    "Celebrations",
    "Gallery",
    "Testimonials",
    "Blog",
    "FAQs",
  ];
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog").getByRole("navigation").getByRole("link")).toHaveText(
      labels,
    );
  } else {
    const nav = page.getByRole("banner").getByRole("navigation", { name: "Main navigation" });
    await expect(nav.getByRole("link")).toHaveText(labels);
    await expect(nav.getByRole("link", { name: "Gallery" })).toHaveAttribute("href", GALLERY);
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
    const tops = await header
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link")
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
    expect(tops).toHaveLength(8);
    for (const top of tops) expect(Math.abs(top - tops[0]!)).toBeLessThan(3);
    const buttons = await header
      .locator("a[data-cta]")
      .evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect()).map((b) => ({ h: b.height, right: b.right })),
      );
    for (const button of buttons) {
      expect(button.h).toBeLessThan(60);
      expect(button.right).toBeLessThanOrEqual(width);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  });
}

test("lists the services in the owner's order, with Dining (fixtures) among them", async ({
  page,
}) => {
  await page.goto(GALLERY);
  await expect(
    page.getByText(
      "Photos and videos from the 60th, 70th and 80th wedding ceremonies we have arranged.",
    ),
  ).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Gallery services" });
  await expect(nav.getByRole("link")).toHaveText([
    "Hall and Decoration",
    "Pooja and Rituals",
    "Procession and Temple",
    "Stay and Rooms",
    "Dining",
    "Music and Family Portraits",
  ]);
  expect(
    await page.locator("section[data-service]").evaluateAll((els) => els.map((e) => e.id)),
  ).toEqual([
    "hall-and-decoration",
    "pooja-and-rituals",
    "procession-and-temple",
    "stay-and-rooms",
    "dining",
    "music-and-portraits",
  ]);
  for (const el of await page.locator("section[data-service]").all()) {
    await expect(el).toHaveAttribute("data-section", "z2.gallery.service");
  }
});

test("the carousels have the scalloped Zone 2 frame, and the first slide of Hall is Altar Decoration", async ({
  page,
}) => {
  await page.goto(GALLERY);
  await expect(carouselOf(page, HALL)).toHaveAttribute("data-frame", "scallop");
  await freeze(page, HALL);
  await expect(
    page.locator(`#${HALL} li[data-role="centre"]`).getByText("Altar Decoration"),
  ).toBeVisible();
  // The migrated photo carries its Basic level as a small chip
  await expect(page.locator(`#${HALL} li[data-role="centre"]`).getByText("Basic")).toBeVisible();
  const border = await page
    .locator(`#${HALL} li[data-role="centre"] [data-frame-box]`)
    .evaluate((el) => getComputedStyle(el).borderTopWidth);
  expect(border).toBe("2px");
});

test("Premium photos carry the Premium chip", async ({ page }) => {
  await page.goto(GALLERY);
  const start = await freeze(page, HALL);
  // Hall's fourth item, Welcome Decoration, is the first Premium one
  const section = page.locator(`#${HALL}`);
  for (let i = 0; i < 3; i += 1) await section.getByRole("button", { name: "Next slide" }).click();
  await expect.poll(() => trackPosition(page, HALL)).toBe(start + 3);
  const centre = section.locator('li[data-role="centre"]');
  await expect(centre.getByText("Welcome Decoration")).toBeVisible();
  await expect(centre.getByText("Premium")).toBeVisible();
});

test("the three slides, the autoplay and the lightbox work here too", async ({ page }) => {
  await page.goto(GALLERY);
  await page.locator(`#${HALL}`).scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);
  await expect.poll(() => trackPosition(page, HALL), { timeout: 6000 }).toBeGreaterThan(0.9);
  const start = await freeze(page, HALL);
  const widths = await page.locator(`#${HALL} li[data-k]`).evaluateAll((els) =>
    els.map((el) => ({
      role: el.getAttribute("data-role"),
      w: el.querySelector("[data-frame-box]")!.getBoundingClientRect().width,
      o: Number(getComputedStyle(el).opacity),
    })),
  );
  const centre = widths.find((slide) => slide.role === "centre")!;
  expect(widths.filter((slide) => slide.o > 0.3)).toHaveLength(3);
  for (const side of widths.filter((slide) => slide.role === "side")) {
    expect(side.w).toBeLessThan(centre.w);
  }
  await page.locator(`#${HALL} li[data-role="centre"] button`).click();
  const counter = page.getByTestId("lightbox-counter");
  await expect(counter).toHaveText(`${(start % 9) + 1} / 9`);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("Pooja and Rituals holds ten photos and a fixture video, and Dining ends with a portrait video", async ({
  page,
}) => {
  await page.goto(GALLERY);
  const pooja = page.locator("#pooja-and-rituals");
  await pooja.scrollIntoViewIfNeeded();
  // 10 photos and one video: 11 in the lightbox
  await pooja.locator('li[data-role="centre"] button').click({ force: true });
  await expect(page.getByTestId("lightbox-counter")).toHaveText(/^\d+ \/ 11$/);
  await page.keyboard.press("Escape");
  const dining = page.locator("#dining");
  await dining.scrollIntoViewIfNeeded();
  await dining.locator('li[data-role="centre"] button').click({ force: true });
  await expect(page.getByTestId("lightbox-counter")).toHaveText(/^\d+ \/ 4$/);
  await page.keyboard.press("Escape");
  await expect(
    dining.locator('li[data-kind="video"]').first().getByText("Video", { exact: true }),
  ).toBeAttached();
});

test("nothing is requested from a video host before a play click, and a click loads the privacy player", async ({
  page,
}) => {
  await stubYoutube(page);
  const urls = watchRequests(page);
  await page.goto(GALLERY);
  await scrollThrough(page);
  await page.waitForLoadState("networkidle");
  expect(urls.filter((url) => VIDEO_HOSTS.test(new URL(url).hostname))).toEqual([]);
  await freeze(page, "pooja-and-rituals");
  await page
    .locator('#pooja-and-rituals li[data-kind="video"] button')
    .first()
    .dispatchEvent("click");
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: /^Play video:/ }).click();
  await expect(dialog.locator("iframe")).toHaveAttribute(
    "src",
    /^https:\/\/www\.youtube-nocookie\.com\/embed\/DEVFIXTUR23/,
  );
});

test("the existing Our Works tabs still work from their own data", async ({ page }) => {
  await page.goto(`${ZONE2}/ourworks`);
  await expect(page.getByRole("tab", { name: "Basic Service Ceremonies" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Premium Service Ceremonies" })).toBeVisible();
  await expect(page.locator('[role="tabpanel"]:visible img').first()).toBeVisible();
});
