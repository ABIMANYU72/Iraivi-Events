import { expect, test } from "@playwright/test";

test.describe("services page", () => {
  test("shows exactly two cards with one accessible link each", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByRole("heading", { level: 1, name: "Our Services" })).toBeVisible();
    const cards = page.locator('[data-section="z1.services.cards"] article');
    await expect(cards).toHaveCount(2);
    await expect(cards.nth(0).getByRole("link")).toHaveCount(1);
    await expect(cards.nth(1).getByRole("link")).toHaveCount(1);
    await expect(cards.nth(0).getByRole("link")).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur",
    );
    await expect(cards.nth(1).getByRole("link")).toHaveAttribute("href", "/weddings");
  });

  test("includes breadcrumb JSON-LD", async ({ page }) => {
    await page.goto("/services");
    const json = await page.locator("script[type='application/ld+json']").first().textContent();
    const data = JSON.parse(json ?? "{}");
    expect(data["@type"]).toBe("BreadcrumbList");
    expect(data.itemListElement).toHaveLength(2);
  });
});
