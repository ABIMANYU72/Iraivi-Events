import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { scrollThrough, ZONE2, ZONE3 } from "./helpers";

/** axe on every new page of every zone, with the dev fixtures on: no serious or critical violations. */

const PAGES = [
  "/gallery",
  "/testimonials",
  `${ZONE2}/gallery`,
  `${ZONE2}/gallery/dev-fixture-ceremony`,
  `${ZONE2}/gallery/basic-service-ceremonies`,
  `${ZONE2}/testimonials`,
  `${ZONE3}/gallery`,
  `${ZONE3}/gallery/dev-fixture-wedding`,
  `${ZONE3}/gallery/dev-fixture-videos-only`,
  `${ZONE3}/testimonials`,
];

async function serious(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  return results.violations
    .filter((violation) => violation.impact === "serious" || violation.impact === "critical")
    .map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(" ")),
    }));
}

test.describe("accessibility (axe)", () => {
  for (const path of PAGES) {
    test(`${path} has no serious or critical violations`, async ({ page }) => {
      await page.goto(path);
      await scrollThrough(page);
      await page.waitForLoadState("networkidle");
      expect(await serious(page)).toEqual([]);
    });
  }

  test("the open lightbox has no serious or critical violations", async ({ page }) => {
    await page.goto(`${ZONE3}/gallery/dev-fixture-wedding`);
    const thumb = page.getByRole("button", { name: /^Open photo:/ }).first();
    await thumb.scrollIntoViewIfNeeded();
    await thumb.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    expect(await serious(page)).toEqual([]);
  });

  test("a playing video has no serious or critical violations", async ({ page }) => {
    await page.route(/youtube-nocookie\.com/, (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html",
        body: "<!doctype html><title>stub</title>",
      }),
    );
    await page.goto(`${ZONE3}/testimonials`);
    await page
      .getByRole("button", { name: /Play video/ })
      .first()
      .click();
    await expect(page.locator("iframe")).toHaveCount(1);
    expect(await serious(page)).toEqual([]);
  });

  test("an opened Read more has no serious or critical violations", async ({ page }) => {
    await page.goto(`${ZONE3}/testimonials`);
    await page.getByRole("button", { name: "Read more" }).first().click();
    expect(await serious(page)).toEqual([]);
  });
});
