import { expect, test } from "@playwright/test";
import { scrollThrough, stubYoutube, VIDEO_HOSTS, watchRequests, ZONE2, ZONE3 } from "./helpers";

/** Gallery pages with the dev fixtures: the filters, the album page, the video players, the lightbox. */

const titles = (page: import("@playwright/test").Page) =>
  page.getByTestId("album-grid").locator("article h2").allTextContents();

test.describe("gallery index", () => {
  test("Zone 3 lists albums newest first with counters and a Project badge only where there is a work", async ({
    page,
  }) => {
    await page.goto(`${ZONE3}/gallery`);
    expect(await titles(page)).toEqual([
      "DEV FIXTURE wedding album",
      "DEV FIXTURE engagement album",
      "DEV FIXTURE videos-only album",
    ]);
    const cards = page.getByTestId("album-grid").locator("article");
    await expect(cards.nth(0)).toContainText("24 photos");
    await expect(cards.nth(0)).toContainText("2 videos");
    await expect(cards.nth(0)).toContainText("Project");
    await expect(cards.nth(1)).toContainText("9 photos");
    await expect(cards.nth(1)).toContainText("1 video");
    await expect(cards.nth(1)).not.toContainText("Project");
    await expect(cards.nth(2)).not.toContainText("photo");
    await expect(cards.nth(0)).toContainText("May 2026");
    // No players on the index, only counters
    await expect(page.getByRole("button", { name: /Play video/ })).toHaveCount(0);
    await expect(page.locator("iframe")).toHaveCount(0);
  });

  test("the media-type filter works and the URL follows", async ({ page }) => {
    await page.goto(`${ZONE3}/gallery`);
    const type = page.getByRole("navigation", { name: "Show photos or videos" });
    await type.getByRole("link", { name: "Photos" }).click();
    await expect(page).toHaveURL(/\/weddings\/gallery\?type=photos$/);
    expect(await titles(page)).toEqual([
      "DEV FIXTURE wedding album",
      "DEV FIXTURE engagement album",
    ]);
    await expect(type.getByRole("link", { name: "Photos" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await type.getByRole("link", { name: "Videos" }).click();
    await expect(page).toHaveURL(/\?type=videos$/);
    expect(await titles(page)).toHaveLength(3);
    await type.getByRole("link", { name: "All", exact: true }).click();
    await expect(page).toHaveURL(/\/weddings\/gallery$/);
  });

  test("the event-type filter is built from the data and combines with the media type", async ({
    page,
  }) => {
    await page.goto(`${ZONE3}/gallery`);
    const events = page.getByRole("navigation", { name: "Show one kind of celebration" });
    await expect(events.getByRole("link")).toHaveText([
      "All events",
      "Wedding",
      "Engagement",
      "Reception",
    ]);
    await events.getByRole("link", { name: "Engagement" }).click();
    await expect(page).toHaveURL(/\?event=engagement$/);
    expect(await titles(page)).toEqual(["DEV FIXTURE engagement album"]);
    await page
      .getByRole("navigation", { name: "Show photos or videos" })
      .getByRole("link", { name: "Videos" })
      .click();
    await expect(page).toHaveURL(/\?type=videos&event=engagement$/);
    expect(await titles(page)).toEqual(["DEV FIXTURE engagement album"]);
    await page.goto(`${ZONE3}/gallery?type=photos&event=reception`);
    await expect(page.getByText("No albums match these filters.")).toBeVisible();
  });

  test("an album card opens its album", async ({ page }) => {
    await page.goto(`${ZONE3}/gallery`);
    await page.getByTestId("album-grid").locator("article").first().getByRole("link").click();
    await expect(page).toHaveURL(`${ZONE3}/gallery/dev-fixture-wedding`);
    await expect(
      page.getByRole("heading", { level: 1, name: "DEV FIXTURE wedding album" }),
    ).toBeVisible();
  });

  test("Zone 2 lists the fixtures first and the real albums after", async ({ page }) => {
    await page.goto(`${ZONE2}/gallery`);
    expect(await titles(page)).toEqual([
      "DEV FIXTURE ceremony album",
      "DEV FIXTURE photos-only album",
      "Basic Service Ceremonies",
      "Premium Service Ceremonies",
    ]);
  });

  test("Zone 1 lists both zones, filters by service, and links into the owning zone", async ({
    page,
  }) => {
    await page.goto("/gallery");
    const hrefs = await page
      .getByTestId("album-grid")
      .locator("article a")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
    expect(hrefs).toContain(`${ZONE2}/gallery/dev-fixture-ceremony`);
    expect(hrefs).toContain(`${ZONE2}/gallery/basic-service-ceremonies`);
    expect(hrefs).toContain(`${ZONE3}/gallery/dev-fixture-wedding`);
    const service = page.getByRole("navigation", { name: "Show one service" });
    await service.getByRole("link", { name: "Weddings", exact: true }).click();
    await expect(page).toHaveURL(/\/gallery\?zone=weddings$/);
    const weddingsOnly = await page
      .getByTestId("album-grid")
      .locator("article a")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
    expect(weddingsOnly.every((href) => href!.startsWith(`${ZONE3}/gallery/`))).toBe(true);
    await page.getByTestId("album-grid").locator("article a").first().click();
    await expect(page).toHaveURL(new RegExp(`${ZONE3}/gallery/`));
  });

  test("nothing is requested from a video host while browsing the index and album pages", async ({
    page,
  }) => {
    const urls = watchRequests(page);
    for (const path of [
      `${ZONE3}/gallery`,
      `${ZONE3}/gallery/dev-fixture-wedding`,
      `${ZONE2}/gallery/dev-fixture-ceremony`,
      "/gallery",
    ]) {
      await page.goto(path);
      await scrollThrough(page);
    }
    await page.waitForLoadState("networkidle");
    expect(urls.filter((url) => VIDEO_HOSTS.test(new URL(url).hostname))).toEqual([]);
  });
});

test.describe("album page", () => {
  test("Zone 3: videos with covers and play buttons, photos, a mini nav and a project button that works", async ({
    page,
  }) => {
    await page.goto(`${ZONE3}/gallery/dev-fixture-wedding`);
    await expect(
      page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Home" }),
    ).toBeVisible();
    const players = page.getByRole("button", { name: /^Play video:/ });
    await expect(players).toHaveCount(2);
    // The duration chip is drawn from an attribute, so it shows without being part of the button's name
    const chip = page
      .getByRole("button", { name: "Play video: DEV FIXTURE wedding video" })
      .locator('[data-duration="4:10"]');
    await expect(chip).toBeVisible();
    expect(await chip.evaluate((el) => getComputedStyle(el, "::before").content)).toBe('"4:10"');
    await expect(page.locator('[data-section="z3.gallery.album-photos"] ul > li')).toHaveCount(24);
    const nav = page.getByRole("navigation", { name: "On this page" });
    await expect(nav.getByRole("link")).toHaveText(["Videos", "Photos"]);
    await nav.getByRole("link", { name: "Photos" }).click();
    await expect(page.locator("#photos")).toBeInViewport();
    const project = page.getByRole("link", { name: "View the project" });
    await expect(project).toHaveAttribute("href", `${ZONE3}/ourworks/sample-family-wedding`);
    await project.click();
    await expect(page).toHaveURL(`${ZONE3}/ourworks/sample-family-wedding`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("Zone 2: no project button when the work exists but is hidden, and a landscape and a portrait player", async ({
    page,
  }) => {
    await page.goto(`${ZONE2}/gallery/dev-fixture-ceremony`);
    await expect(page.getByRole("link", { name: "View the project" })).toHaveCount(0);
    const landscape = page.locator('[data-ratio="landscape"]').first();
    const portrait = page.locator('[data-ratio="portrait"]').first();
    const l = await landscape.locator("button").boundingBox();
    const p = await portrait.locator("button").boundingBox();
    expect(l!.width / l!.height).toBeCloseTo(16 / 9, 1);
    expect(p!.height / p!.width).toBeCloseTo(16 / 9, 1);
    // The portrait video with no cover draws the ornamental panel and still has a play button
    await expect(portrait.getByRole("button", { name: /Play video/ })).toBeVisible();
    await expect(portrait.locator("img")).toHaveCount(0);
  });

  test("a play click swaps the cover for the privacy player; the first video resets when the second starts", async ({
    page,
  }) => {
    await stubYoutube(page);
    await page.goto(`${ZONE3}/gallery/dev-fixture-wedding`);
    const first = page.getByRole("button", { name: "Play video: DEV FIXTURE wedding video" });
    await first.scrollIntoViewIfNeeded();
    await first.click();
    const frame = page.locator("iframe");
    await expect(frame).toHaveCount(1);
    await expect(frame).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/DEVFIXTUR03?autoplay=1&rel=0&playsinline=1&modestbranding=1",
    );
    await expect(frame).toHaveAttribute("title", "DEV FIXTURE wedding video");
    await expect(frame).toBeFocused();
    await page.getByRole("button", { name: "Play video: DEV FIXTURE wedding short" }).click();
    await expect(frame).toHaveCount(1);
    await expect(frame).toHaveAttribute("title", "DEV FIXTURE wedding short");
    await expect(
      page.getByRole("button", { name: "Play video: DEV FIXTURE wedding video" }),
    ).toBeVisible();
  });

  test("Enter and Space start a video", async ({ page }) => {
    await stubYoutube(page);
    await page.goto(`${ZONE3}/gallery/dev-fixture-wedding`);
    const first = page.getByRole("button", { name: "Play video: DEV FIXTURE wedding video" });
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("iframe")).toHaveCount(1);
    await page.reload();
    await page.getByRole("button", { name: "Play video: DEV FIXTURE wedding video" }).focus();
    await page.keyboard.press("Space");
    await expect(page.locator("iframe")).toHaveCount(1);
  });

  test("the lightbox flows from the keyboard and gives focus back to the thumbnail", async ({
    page,
  }) => {
    await page.goto(`${ZONE3}/gallery/dev-fixture-wedding`);
    const thumb = page.getByRole("button", { name: /^Open photo:/ }).nth(4);
    await thumb.scrollIntoViewIfNeeded();
    await thumb.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByTestId("lightbox-counter")).toHaveText("5 / 24");
    await expect(page.getByRole("dialog")).toContainText("DEV FIXTURE caption 5");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("lightbox-counter")).toHaveText("6 / 24");
    // Tab stays in the viewer
    for (let i = 0; i < 5; i += 1) await page.keyboard.press("Tab");
    expect(
      await page.getByRole("dialog").evaluate((el) => el.contains(document.activeElement)),
    ).toBe(true);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.getByRole("button", { name: /^Open photo:/ }).nth(4)).toBeFocused();
  });

  test("previous and next album stay inside the zone, and Back to gallery returns", async ({
    page,
  }) => {
    await page.goto(`${ZONE3}/gallery/dev-fixture-engagement`);
    const pager = page.getByRole("navigation", { name: "More albums" });
    await expect(pager.getByRole("link", { name: /Previous album/ })).toHaveAttribute(
      "href",
      `${ZONE3}/gallery/dev-fixture-wedding`,
    );
    await expect(pager.getByRole("link", { name: /Next album/ })).toHaveAttribute(
      "href",
      `${ZONE3}/gallery/dev-fixture-videos-only`,
    );
    await pager.getByRole("link", { name: /Next album/ }).click();
    await expect(page).toHaveURL(`${ZONE3}/gallery/dev-fixture-videos-only`);
    // The last album has no next link and no photos section
    await expect(page.getByRole("link", { name: /Next album/ })).toHaveCount(0);
    await expect(page.locator("#photos")).toHaveCount(0);
    await page.getByRole("link", { name: "Back to gallery" }).click();
    await expect(page).toHaveURL(`${ZONE3}/gallery`);
  });

  test("a hidden or unknown album is a 404", async ({ page }) => {
    expect((await page.goto(`${ZONE3}/gallery/not-an-album`))?.status()).toBe(404);
    // An album of another zone is not in this zone
    expect((await page.goto(`${ZONE3}/gallery/dev-fixture-ceremony`))?.status()).toBe(404);
  });
});

test.describe("case study integration", () => {
  test("a Zone 3 case study links to its gallery and testimonial, and the links land", async ({
    page,
  }) => {
    await page.goto(`${ZONE3}/ourworks/sample-family-wedding`);
    const links = page.getByTestId("case-study-media-links");
    await expect(links.getByRole("link", { name: "View the full gallery" })).toHaveAttribute(
      "href",
      `${ZONE3}/gallery/dev-fixture-wedding`,
    );
    await links.getByRole("link", { name: "Read their testimonial" }).click();
    await expect(page).toHaveURL(`${ZONE3}/testimonials#dev-fixture-w-video`);
    await expect(page.locator("#dev-fixture-w-video")).toBeInViewport();
  });

  test("a case study with neither shows no extra links", async ({ page }) => {
    await page.goto(`${ZONE3}/ourworks/sample-traditional-wedding`);
    await expect(page.getByTestId("case-study-media-links")).toHaveCount(0);
  });

  test("Zone 1 links a milestone case study to the album in Zone 2 and the testimonial on its own page", async ({
    page,
  }) => {
    await page.goto("/ourworks/sample-60th-wedding-ceremony");
    const links = page.getByTestId("case-study-media-links");
    await expect(links.getByRole("link", { name: "View the full gallery" })).toHaveAttribute(
      "href",
      `${ZONE2}/gallery/dev-fixture-ceremony`,
    );
    await expect(links.getByRole("link", { name: "Read their testimonial" })).toHaveAttribute(
      "href",
      "/testimonials#dev-fixture-m-video",
    );
  });
});
