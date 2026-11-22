import { expect, test } from "@playwright/test";

const base = "/60th-wedding-thirukadaiyur";

test.describe("zone 2 celebrations", () => {
  test("renders five cards with the couple's photo, a slideshow and four story beats each", async ({
    page,
  }) => {
    await page.goto(`${base}/ourworks`);
    await expect(page.getByRole("heading", { level: 1, name: "Celebrations" })).toBeVisible();
    const stories = page.locator('[data-section="z2.works.stories"] article');
    await expect(stories).toHaveCount(5);
    await expect(stories.first()).toContainText("S.Ravi & R.Geetha");
    await expect(stories.first().getByRole("heading", { level: 3 })).toHaveText([
      "How it began",
      "The ceremony",
      "What made it special",
      "How it ended",
    ]);
    await expect(stories.first().getByAltText("S.Ravi & R.Geetha: the couple")).toBeAttached();
    await expect(
      stories.first().getByRole("region", { name: "S.Ravi & R.Geetha: photos" }),
    ).toBeVisible();
  });

  test("the photos show three at a time, move on by themselves and can be paused", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(`${base}/ourworks`);
    const card = page.locator("#function-1");
    const carousel = card.getByRole("region", { name: "S.Ravi & R.Geetha: photos" });
    await carousel.scrollIntoViewIfNeeded();
    const track = carousel.getByTestId("carousel-track");
    await expect(carousel.locator('li[data-role="centre"]')).toHaveCount(1);
    await expect(carousel.locator('li[data-role="side"]')).toHaveCount(2);
    const start = await track.getAttribute("data-pos");
    await expect(track).not.toHaveAttribute("data-pos", start!, { timeout: 5000 });
    await carousel.getByRole("button", { name: "Pause slideshow" }).click();
    await page.waitForTimeout(500);
    const frozen = await track.getAttribute("data-pos");
    await page.waitForTimeout(2500);
    await expect(track).toHaveAttribute("data-pos", frozen!);
  });

  test("clicking a slideshow photo opens it in the framed lightbox", async ({ page }) => {
    await page.goto(`${base}/ourworks`);
    const card = page.locator("#function-2");
    await card.scrollIntoViewIfNeeded();
    await card.locator('li[data-role="centre"] button').click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("View their testimonial opens the matching testimonial", async ({ page }) => {
    await page.goto(`${base}/ourworks`);
    await page.getByRole("link", { name: "View their testimonial" }).nth(2).click();
    await expect(page).toHaveURL(/\/testimonials#function-3$/);
    await expect(page.locator("#function-3")).toBeVisible();
  });

  test("the old gallery tabs are gone and the celebration photos run on the home page", async ({
    page,
  }) => {
    await page.goto(`${base}/ourworks`);
    await expect(page.getByRole("tab")).toHaveCount(0);
    await page.goto(base);
    await expect(
      page.locator('[data-section="z2.home.moments"] img[alt^="S.Ravi & R.Geetha"]').first(),
    ).toBeAttached();
  });

  test("case study routes 404 while none exist", async ({ page }) => {
    const response = await page.goto(`${base}/ourworks/sample-60th-wedding-ceremony`);
    expect(response?.status()).toBe(404);
  });
});
