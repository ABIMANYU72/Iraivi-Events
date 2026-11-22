import { expect, test } from "@playwright/test";

test.describe("zone 3 our works", () => {
  test("lists the four celebrations and the closing call to action", async ({ page }) => {
    await page.goto("/weddings/ourworks");
    await expect(page.getByRole("heading", { level: 1, name: "Celebrations" })).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(4);
    await expect(
      page.getByRole("heading", { name: "Dreaming of your wedding day? Ask us anything." }),
    ).toBeVisible();
  });

  test("a detail page renders with the Sample badge and zone links", async ({ page }) => {
    await page.goto("/weddings/ourworks/sample-engagement-and-reception");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "An engagement and reception, planned together",
      }),
    ).toBeVisible();
    await expect(page.getByText("Sample", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to Our Works" })).toHaveAttribute(
      "href",
      "/weddings/ourworks",
    );
    await expect(page.getByText("Venue and stage design for both functions")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Gallery" })).toHaveCount(0);
  });

  test("other zones' case studies and unknown slugs are 404s", async ({ page }) => {
    expect((await page.goto("/weddings/ourworks/sample-60th-wedding-ceremony"))?.status()).toBe(
      404,
    );
    expect((await page.goto("/weddings/ourworks/nope"))?.status()).toBe(404);
  });

  test("the home preview links into the zone", async ({ page }) => {
    await page.goto("/weddings");
    const section = page.locator("[data-section='z3.home.works']");
    // The same celebrations as the Celebrations page, each linking to its card
    await expect(section.getByRole("listitem")).toHaveCount(4);
    await expect(
      section.getByRole("link", { name: "See their celebration: K.Suthi & K.Yazhini" }),
    ).toHaveAttribute("href", "/weddings/ourworks#wedding-function-2");
    await expect(section.getByRole("link", { name: "View all celebrations" })).toHaveAttribute(
      "href",
      "/weddings/ourworks",
    );
  });
});
