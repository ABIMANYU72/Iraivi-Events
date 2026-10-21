import { expect, test } from "@playwright/test";
import { scrollThrough, stubYoutube, VIDEO_HOSTS, watchRequests, ZONE2, ZONE3 } from "./helpers";

/** Testimonials pages with the dev fixtures. Zone 3 has eight fixtures; Zone 2 four plus the four real ones. */

const cards = (page: import("@playwright/test").Page) =>
  page.locator('[data-section$=".testimonials.list"] article');

test.describe("testimonials layout", () => {
  test("each card is a large split: media one side, the words the other, alternating on wide screens", async ({
    page,
    isMobile,
  }) => {
    await page.goto(`${ZONE3}/testimonials`);
    await expect(page.getByRole("heading", { level: 1, name: "Testimonials" })).toBeVisible();
    const first = cards(page).nth(0);
    await expect(first.getByRole("button", { name: /^Play video:/ })).toBeVisible();
    await expect(first.locator("blockquote")).toBeVisible();
    const media = async (index: number) =>
      (await cards(page).nth(index).locator("[data-portrait]").boundingBox())!;
    const text = async (index: number) =>
      (await cards(page).nth(index).locator("blockquote").boundingBox())!;
    if (isMobile) {
      expect((await media(0)).y).toBeLessThan((await text(0)).y);
      expect((await media(1)).y).toBeLessThan((await text(1)).y);
    } else {
      expect((await media(0)).x).toBeLessThan((await text(0)).x);
      expect((await media(1)).x).toBeGreaterThan((await text(1)).x);
      expect((await media(2)).x).toBeLessThan((await text(2)).x);
    }
  });

  test("the video, photo and text-only variants each show what they should", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials`);
    const video = page.locator('article[data-media="video"]').first();
    await expect(video.getByRole("button", { name: /Play video/ })).toBeVisible();
    const photo = page.locator('article[data-media="photo"]').first();
    await expect(photo.getByRole("img", { name: "Photo of the family" })).toBeVisible();
    await expect(photo.getByRole("button", { name: /Play video/ })).toHaveCount(0);
    const none = page.locator('article[data-media="none"]').first();
    await expect(none.locator("img")).toHaveCount(0);
    await expect(none.getByRole("button", { name: /Play video/ })).toHaveCount(0);
  });

  test("a portrait video gets a narrow 9:16 frame, centred in its column", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials`);
    const portraitCard = page
      .locator('article[data-media="video"]')
      .filter({ has: page.locator('[data-ratio="portrait"]') })
      .first();
    await portraitCard.scrollIntoViewIfNeeded();
    const button = await portraitCard.getByRole("button", { name: /Play video/ }).boundingBox();
    expect(button!.height / button!.width).toBeCloseTo(16 / 9, 1);
    expect(button!.width).toBeLessThanOrEqual(330);
    const column = await portraitCard.locator("[data-portrait]").boundingBox();
    const centreOfFrame = button!.x + button!.width / 2;
    expect(Math.abs(centreOfFrame - (column!.x + column!.width / 2))).toBeLessThan(4);
  });

  test("a play click loads the privacy player in the card", async ({ page }) => {
    await stubYoutube(page);
    await page.goto(`${ZONE3}/testimonials`);
    const card = cards(page).first();
    await card.getByRole("button", { name: /Play video/ }).click();
    const frame = card.locator("iframe");
    await expect(frame).toHaveAttribute(
      "src",
      /^https:\/\/www\.youtube-nocookie\.com\/embed\/DEVFIXTUR13\?autoplay=1/,
    );
    await expect(frame).toBeFocused();
  });

  test("nothing is requested from a video host before a play click", async ({ page }) => {
    const urls = watchRequests(page);
    for (const path of [`${ZONE3}/testimonials`, `${ZONE2}/testimonials`, "/testimonials"]) {
      await page.goto(path);
      await scrollThrough(page);
    }
    await page.waitForLoadState("networkidle");
    expect(urls.filter((url) => VIDEO_HOSTS.test(new URL(url).hostname))).toEqual([]);
  });
});

test.describe("project button", () => {
  test("appears only where the work is visible and goes to that project", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials`);
    const buttons = page.getByRole("link", { name: "View their experience" });
    await expect(buttons).toHaveCount(1);
    await expect(buttons).toHaveAttribute("href", `${ZONE3}/ourworks/sample-family-wedding`);
    await buttons.click();
    await expect(page).toHaveURL(`${ZONE3}/ourworks/sample-family-wedding`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("is absent in Zone 2, where the work exists but is hidden, so it never links to a 404", async ({
    page,
  }) => {
    await page.goto(`${ZONE2}/testimonials`);
    await expect(page.getByRole("link", { name: "View their experience" })).toHaveCount(0);
  });
});

test.describe("Read more, Show more and deep links", () => {
  test("Read more opens and closes the longer story", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials`);
    const card = page.locator("#dev-fixture-w-video");
    const toggle = card.getByRole("button", { name: "Read more" });
    await toggle.scrollIntoViewIfNeeded();
    await expect(card.getByText(/DEV FIXTURE story/)).toBeHidden();
    await toggle.click();
    await expect(card.getByText(/DEV FIXTURE story/)).toBeVisible();
    await expect(card.getByRole("button", { name: "Read less" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await card.getByRole("button", { name: "Read less" }).click();
    await expect(card.getByText(/DEV FIXTURE story/)).toBeHidden();
  });

  test("Show more reveals the rest without moving the cards above it", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials`);
    await expect(cards(page).filter({ visible: true })).toHaveCount(6);
    const top = (id: string) =>
      page.evaluate(
        (value) => document.getElementById(value)!.getBoundingClientRect().top + window.scrollY,
        id,
      );
    const before = await top("dev-fixture-w-video");
    const more = page.getByRole("button", { name: "Show more" });
    await more.scrollIntoViewIfNeeded();
    await more.focus();
    await page.keyboard.press("Enter");
    await expect(cards(page).filter({ visible: true })).toHaveCount(8);
    await expect(more).toHaveCount(0);
    expect(await top("dev-fixture-w-video")).toBe(before);
  });

  test("a #link to a card scrolls it into view below the navbar", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials#dev-fixture-w-photo`);
    const card = page.locator("#dev-fixture-w-photo");
    await expect(card).toBeInViewport();
    await expect
      .poll(async () => {
        const box = await card.boundingBox();
        const header = await page.locator("header").first().boundingBox();
        return box && header ? box.y - (header.y + header.height) : -1;
      })
      .toBeGreaterThanOrEqual(0);
  });

  test("a #link to a card behind Show more opens the list first", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials#dev-fixture-w-8`);
    await expect(page.locator("#dev-fixture-w-8")).toBeInViewport();
    await expect(cards(page).filter({ visible: true })).toHaveCount(8);
    await expect(page.getByRole("button", { name: "Show more" })).toHaveCount(0);
  });
});

test.describe("filters and Zone 1", () => {
  test("the event filter works and the URL follows", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials`);
    const filter = page.getByRole("navigation", { name: "Show one kind of celebration" });
    await expect(filter.getByRole("link")).toHaveText([
      "All",
      "Wedding",
      "Engagement",
      "Reception",
    ]);
    await filter.getByRole("link", { name: "Engagement" }).click();
    await expect(page).toHaveURL(/\/weddings\/testimonials\?event=engagement$/);
    await expect(cards(page)).toHaveCount(2);
    await expect(filter.getByRole("link", { name: "Engagement" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("Zone 1 lists both zones and filters by service", async ({ page }) => {
    await page.goto("/testimonials");
    await expect(page.locator("#govidharajulu")).toHaveCount(1);
    await expect(page.locator("#dev-fixture-w-video")).toHaveCount(1);
    const service = page.getByRole("navigation", { name: "Show one service" });
    await service.getByRole("link", { name: "Milestone Weddings" }).click();
    await expect(page).toHaveURL(/\/testimonials\?zone=milestone$/);
    await expect(page.locator("#dev-fixture-w-video")).toHaveCount(0);
    await expect(page.locator("#govidharajulu")).toHaveCount(1);
  });

  test("Zone 2 shows the four real testimonials with the fixtures", async ({ page }) => {
    await page.goto(`${ZONE2}/testimonials`);
    for (const id of ["govidharajulu", "velayutham", "subramaniam", "meghanathan"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
    // Order: the four real ones keep their order, then the fixtures newest first
    const ids = await page
      .locator('[data-section="z2.testimonials.list"] ul > li')
      .evaluateAll((els) => els.map((e) => e.id));
    expect(ids.slice(0, 4)).toEqual(["govidharajulu", "velayutham", "subramaniam", "meghanathan"]);
  });
});
