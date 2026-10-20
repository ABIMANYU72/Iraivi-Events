import { expect, test } from "@playwright/test";

test.describe("layout and conversion elements", () => {
  test("has no horizontal scroll at 360px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("tel and wa.me links are correct", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('a[href="tel:+919962840408"]:visible').first()).toBeVisible();
    const wa = await page.locator('a[href^="https://wa.me/919962840408"]').count();
    expect(wa).toBeGreaterThan(0);
  });

  test("skip link is first in tab order and targets main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await expect(skip).toHaveAttribute("href", "#main-content");
    await expect(page.locator("main#main-content")).toHaveCount(1);
  });

  test("mobile menu works by keyboard", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Home" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("floating WhatsApp button and sticky call bar do not overlap on mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/");
    const fab = await page.getByRole("link", { name: "Chat with us on WhatsApp" }).boundingBox();
    const bar = await page.getByTestId("sticky-call-bar").boundingBox();
    expect(fab).not.toBeNull();
    expect(bar).not.toBeNull();
    expect(fab!.y + fab!.height).toBeLessThanOrEqual(bar!.y);
  });

  test("no tracking scripts without env IDs", async ({ page }) => {
    await page.goto("/");
    const html = await page.content();
    expect(html).not.toContain("googletagmanager");
    expect(html).not.toContain("clarity.ms");
  });
});
