import { expect, type Page } from "@playwright/test";

/** Hosts a visitor's browser must not contact before pressing play. */
export const VIDEO_HOSTS = /youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com/;

/**
 * The dev fixtures use fake YouTube IDs. After a click the page really does ask the privacy
 * player for them, so the tests answer that request with an empty page instead of the internet.
 */
export async function stubYoutube(page: Page): Promise<void> {
  await page.route(/https:\/\/www\.youtube-nocookie\.com\/.*/, (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<!doctype html><title>stub</title>",
    }),
  );
}

/** Every request the page makes from now on. */
export function watchRequests(page: Page): string[] {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));
  return urls;
}

/** Scrolls the whole page once, so lazy images load and reveals run. */
export async function scrollThrough(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 90));
    }
    window.scrollTo(0, 0);
  });
}

export const ZONE3 = "/weddings";
export const ZONE2 = "/60th-wedding-thirukkadaiyur";

export const ZONE1 = "";

/** The carousel of one service on the current page (id is the section id). */
export function carouselOf(page: Page, sectionId: string) {
  return page.locator(`#${sectionId} [aria-roledescription="carousel"]`);
}

/** The continuous position of a carousel's track (slide units). */
export async function trackPosition(page: Page, sectionId: string): Promise<number> {
  const value = await page
    .locator(`#${sectionId} [data-testid="carousel-track"]`)
    .getAttribute("data-pos");
  return Number(value);
}

/** Waits until the track has stopped (the position stays the same over 250ms), then returns it. */
export async function settledPosition(page: Page, sectionId: string): Promise<number> {
  let previous = Number.NaN;
  for (let i = 0; i < 40; i += 1) {
    const now = await trackPosition(page, sectionId);
    if (now === previous) return now;
    previous = now;
    await page.waitForTimeout(250);
  }
  return previous;
}

/** Waits for the carousel to settle on a slide (integer position), returning that position. */
export async function onASlide(page: Page, sectionId: string): Promise<number> {
  let value = Number.NaN;
  await expect
    .poll(
      async () => {
        value = await trackPosition(page, sectionId);
        return Number.isInteger(value);
      },
      { timeout: 8000 },
    )
    .toBe(true);
  return value;
}
