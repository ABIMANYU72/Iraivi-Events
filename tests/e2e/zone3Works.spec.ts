import { expect, test } from "@playwright/test";

test.describe("zone 3 our works", () => {
  test("lists three sample cards with badges, the sample note and no gallery", async ({ page }) => {
    await page.goto("/weddings/ourworks");
    await expect(page.getByRole("heading", { level: 1, name: "Our Works" })).toBeVisible();
    await expect(page).toHaveTitle("Our Works | Iraivi Events");
    await expect(page.getByRole("article")).toHaveCount(3);
    await expect(page.getByText("Sample", { exact: true })).toHaveCount(3);
    await expect(
      page.getByText(/These are sample entries that show how each celebration/),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Photo gallery" })).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Dreaming of your wedding day? Ask us anything." }),
    ).toBeVisible();
  });

  test("shows only wedding case studies, not the milestone samples", async ({ page }) => {
    await page.goto("/weddings/ourworks");
    await expect(page.getByText("A 60th wedding ceremony, planned around the family")).toHaveCount(
      0,
    );
    await expect(
      page.getByText("A traditional wedding, arranged around both families' customs"),
    ).toBeVisible();
    await expect(page.getByText("An engagement and reception, planned together")).toBeVisible();
    await expect(page.getByText("A family wedding, coordinated end to end")).toBeVisible();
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

  test("a card opens its detail page", async ({ page }) => {
    await page.goto("/weddings/ourworks");
    await page.getByRole("link", { name: "A family wedding, coordinated end to end" }).click();
    await expect(page).toHaveURL(/\/weddings\/ourworks\/sample-family-wedding$/);
  });

  test("other zones' case studies and unknown slugs are 404s", async ({ page }) => {
    expect((await page.goto("/weddings/ourworks/sample-60th-wedding-ceremony"))?.status()).toBe(
      404,
    );
    expect((await page.goto("/weddings/ourworks/nope"))?.status()).toBe(404);
  });

  test("the home preview links into the zone", async ({ page }) => {
    await page.goto("/weddings");
    const section = page.locator("section[aria-labelledby='works-heading']");
    await expect(section.getByRole("article")).toHaveCount(3);
    await expect(section.getByRole("link", { name: "View all our works" })).toHaveAttribute(
      "href",
      "/weddings/ourworks",
    );
  });
});
