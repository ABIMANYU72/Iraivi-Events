import { expect, test } from "@playwright/test";

test.describe("our works", () => {
  test("lists every celebration of both sites and filters by site", async ({ page }) => {
    await page.goto("/ourworks");
    const filter = page.getByRole("navigation", { name: "Filter by celebration type" });
    await expect(page.getByRole("heading", { level: 1, name: "Celebrations" })).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(9);

    await filter.getByRole("link", { name: "Milestone Weddings", exact: true }).click();
    await expect(page).toHaveURL(/\?zone=milestone$/);
    await expect(page.getByRole("article")).toHaveCount(5);

    await filter.getByRole("link", { name: "Weddings", exact: true }).click();
    await expect(page.getByRole("article")).toHaveCount(4);
  });

  test("canonical stays on /ourworks when filtered", async ({ page }) => {
    await page.goto("/ourworks?zone=weddings");
    const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
    expect(canonical).toMatch(/\/ourworks$/);
  });

  test("detail page renders and unknown slugs 404", async ({ page }) => {
    await page.goto("/ourworks/sample-60th-wedding-ceremony");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "A 60th wedding ceremony, planned around the family",
      }),
    ).toBeVisible();
    await expect(page.getByText("Sample", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Gallery" })).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Got a question? Let's talk about your celebration." }),
    ).toBeVisible();

    const response = await page.goto("/ourworks/does-not-exist");
    expect(response?.status()).toBe(404);
  });
});
