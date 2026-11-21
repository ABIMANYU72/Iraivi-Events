import { expect, test, type Page } from "@playwright/test";
import {
  onASlide,
  scrollThrough,
  trackPosition,
  VIDEO_HOSTS,
  watchRequests,
  ZONE2,
  ZONE3,
} from "./helpers";

/**
 * Zone 1's Gallery with the dev fixtures on: two groups, and inside each the same service
 * sections (from the same data) as that zone's own Gallery page.
 */

test.use({ reducedMotion: "no-preference" });

const SERVICES_Z2 = [
  "hall-and-decoration",
  "pooja-and-rituals",
  "procession-and-temple",
  "stay-and-rooms",
  "dining",
  "music-and-portraits",
];
const SERVICES_Z3 = [
  "venue-and-hall",
  "decoration-and-stage",
  "catering",
  "photography-and-videography",
  "guest-welcome-and-stay",
  "on-the-day-coordination",
];

async function sectionsIn(page: Page, scope: string) {
  return page.locator(`${scope} section[data-service]`).evaluateAll((els) =>
    els.map((el) => ({
      id: el.id,
      service: el.getAttribute("data-service"),
      dataSection: el.getAttribute("data-section"),
      title: el.querySelector("h2, h3")?.textContent,
      count: el.querySelector("[data-count]")?.getAttribute("data-count"),
      frame: el.querySelector("[data-frame]")?.getAttribute("data-frame"),
      region: el.querySelector('[aria-roledescription="carousel"]')?.getAttribute("aria-label"),
    })),
  );
}

test("the navbar reads Home, About, Services, Celebrations, Gallery, Testimonials, Blog, FAQs", async ({
  page,
  isMobile,
}) => {
  await page.goto("/gallery");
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
    await expect(nav.getByRole("link", { name: "Gallery" })).toHaveAttribute("href", "/gallery");
  }
});

for (const width of [1280, 1366, 1440]) {
  test(`at ${width}px the navbar stays on one line and nothing overflows`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "desktop widths");
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/gallery");
    const tops = await page
      .getByRole("banner")
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link")
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
    expect(tops).toHaveLength(8);
    for (const top of tops) expect(Math.abs(top - tops[0]!)).toBeLessThan(3);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  });
}

test("has the hero, then Milestone Weddings and Weddings as two groups, in that order", async ({
  page,
}) => {
  await page.goto("/gallery");
  await expect(page.getByRole("heading", { level: 1, name: "Gallery" })).toBeVisible();
  await expect(
    page.getByText("Photos and videos from the celebrations we plan, organised by service."),
  ).toBeVisible();
  const first = page.locator("#milestone-weddings");
  const second = page.locator("#weddings");
  await expect(first).toHaveAttribute("data-zone", "milestone");
  await expect(second).toHaveAttribute("data-zone", "weddings");
  await expect(
    first.getByRole("heading", { level: 2, name: "Milestone Weddings (60th, 70th, 80th)" }),
  ).toBeVisible();
  await expect(second.getByRole("heading", { level: 2, name: "Weddings" })).toBeVisible();
  const [a, b] = await Promise.all([first.boundingBox(), second.boundingBox()]);
  expect(a!.y).toBeLessThan(b!.y);
  await expect(page.locator('[data-section="z1.gallery.group-milestone"]')).toHaveCount(1);
  await expect(page.locator('[data-section="z1.gallery.group-weddings"]')).toHaveCount(1);
  await expect(first.getByRole("link", { name: "Open in Milestone Weddings" })).toHaveAttribute(
    "href",
    ZONE2 + "/gallery",
  );
  await expect(second.getByRole("link", { name: "Open in Weddings" })).toHaveAttribute(
    "href",
    ZONE3 + "/gallery",
  );
});

test("each group has the same sections as that zone's own Gallery", async ({ page }) => {
  await page.goto("/gallery");
  const milestoneGroup = await sectionsIn(page, "#milestone-weddings");
  const weddingsGroup = await sectionsIn(page, "#weddings");
  expect(milestoneGroup.map((s) => s.service)).toEqual(SERVICES_Z2);
  expect(weddingsGroup.map((s) => s.service)).toEqual(SERVICES_Z3);
  // Anchors carry the zone, so no id is used twice
  expect(milestoneGroup.map((s) => s.id)).toEqual(SERVICES_Z2.map((id) => `${id}-milestone`));
  expect(weddingsGroup.map((s) => s.id)).toEqual(SERVICES_Z3.map((id) => `${id}-weddings`));
  const ids = await page.locator("[id]").evaluateAll((els) => els.map((e) => e.id));
  expect(new Set(ids).size).toBe(ids.length);

  await page.goto(`${ZONE2}/gallery`);
  const ownZone2 = await sectionsIn(page, "main");
  await page.goto(`${ZONE3}/gallery`);
  const ownZone3 = await sectionsIn(page, "main");
  const compare = (grouped: typeof milestoneGroup, own: typeof ownZone2, zone: string) => {
    expect(grouped.map((s) => ({ ...s, id: s.id.replace(`-${zone}`, "") }))).toEqual(
      // A zone's own page uses H2 titles; Zone 1 uses H3 under the group heading
      own.map((s) => ({ ...s })),
    );
  };
  compare(milestoneGroup, ownZone2, "milestone");
  compare(weddingsGroup, ownZone3, "weddings");
});

test("each group wears its own zone: frames and accent colours", async ({ page }) => {
  await page.goto("/gallery");
  await expect(page.locator("#milestone-weddings [data-frame]").first()).toHaveAttribute(
    "data-frame",
    "scallop",
  );
  await expect(page.locator("#weddings [data-frame]").first()).toHaveAttribute(
    "data-frame",
    "arch",
  );
  const accent = (scope: string) =>
    page
      .locator(scope)
      .evaluate((el) => getComputedStyle(el).getPropertyValue("--color-accent").trim());
  const milestone = await accent("#milestone-weddings");
  const weddings = await accent("#weddings");
  expect(milestone).not.toBe("");
  expect(weddings).not.toBe("");
  expect(weddings).not.toBe(milestone);
});

test("the nav has two group anchors, and the pills follow the group in view", async ({ page }) => {
  await page.goto("/gallery");
  const nav = page.getByRole("navigation", { name: "Gallery services" });
  const groups = nav.locator('ul[data-row="groups"]');
  await expect(groups.getByRole("link")).toHaveText(["Milestone Weddings", "Weddings"]);
  const services = nav.locator('ul[data-row="services"]');
  await expect(services.getByRole("link").first()).toHaveText("Hall and Decoration");
  await expect(services.getByRole("link")).toHaveCount(SERVICES_Z2.length);
  await groups.getByRole("link", { name: "Weddings", exact: true }).click();
  await expect(page).toHaveURL(/#weddings$/);
  await expect(services.getByRole("link").first()).toHaveText("Venue and Hall");
  await expect(services.getByRole("link")).toHaveCount(SERVICES_Z3.length);
  await expect(groups.getByRole("link", { name: "Weddings", exact: true })).toHaveAttribute(
    "aria-current",
    "location",
  );
  // The group heading is not hidden behind the sticky bars
  const top = await page.locator("#weddings").evaluate((el) => el.getBoundingClientRect().top);
  const bars = await nav.evaluate((el) => el.getBoundingClientRect().bottom);
  expect(top).toBeGreaterThanOrEqual(bars - 40);
  await services.getByRole("link", { name: "Catering" }).click();
  await expect(page).toHaveURL(/#catering-weddings$/);
  await expect(services.getByRole("link", { name: "Catering" })).toHaveAttribute(
    "aria-current",
    "location",
  );
});

test("the carousels work inside the groups, and the first one loads eagerly", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "uses the pointer");
  await page.goto("/gallery");
  const id = "venue-and-hall-weddings";
  await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  await page.mouse.move(2, 2);
  await expect.poll(() => trackPosition(page, id), { timeout: 6000 }).toBeGreaterThan(0.9);
  await page.locator(`#${id}`).getByTestId("carousel-pause").click();
  await onASlide(page, id);
  await page.locator(`#${id} li[data-role="centre"] button`).click();
  await expect(page.getByTestId("lightbox-counter")).toHaveText(/^\d+ \/ 5$/);
  await page.keyboard.press("Escape");
  const loading = await page
    .locator('section[data-service] li[data-role="centre"] img')
    .evaluateAll((els) => els.map((el) => el.getAttribute("loading")));
  expect(loading[0]).toBe("eager");
  expect(loading.slice(1).every((value) => value === "lazy")).toBe(true);
});

test("video slides show covers with play buttons and nothing loads from a video host", async ({
  page,
}) => {
  const urls = watchRequests(page);
  await page.goto("/gallery");
  await scrollThrough(page);
  await page.waitForLoadState("networkidle");
  expect(urls.filter((url) => VIDEO_HOSTS.test(new URL(url).hostname))).toEqual([]);
  await expect(page.locator("iframe")).toHaveCount(0);
  const videos = page.locator('li[data-kind="video"]');
  expect(await videos.count()).toBeGreaterThan(0);
  await expect(videos.first().locator("svg")).toHaveCount(1);
});

test("a case study page links to the zone's Gallery when it has something to show", async ({
  page,
}) => {
  await page.goto(`${ZONE3}/ourworks/sample-family-wedding`);
  await expect(page.getByRole("link", { name: "View the gallery" })).toHaveAttribute(
    "href",
    `${ZONE3}/gallery`,
  );
});
