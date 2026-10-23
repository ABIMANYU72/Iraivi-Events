import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("has one H1 and sections in the specified order", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    const headings = await page.locator("main h2").allTextContents();
    expect(headings).toEqual([
      "Two ways we celebrate with you",
      "Planning that begins with listening",
      "How we work",
      "Why families choose Iraivi Events",
      "Everything in one place",
      "Recent celebrations",
      "Common questions",
    ]);
  });

  test("does not render the empty testimonials section", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Words from families")).toHaveCount(0);
  });

  test("zone cards link to the zone routes and are keyboard operable", async ({ page }) => {
    await page.goto("/");
    const milestone = page.getByRole("link", { name: "Explore Milestone Weddings" });
    const weddings = page.getByRole("link", { name: "Explore Weddings" });
    await expect(milestone).toHaveAttribute("href", "/60th-wedding-thirukkadaiyur");
    await expect(weddings).toHaveAttribute("href", "/weddings");
    await milestone.focus();
    await expect(milestone).toBeFocused();
  });

  test("the hero has only the Send an Enquiry button and the home page has no form", async ({
    page,
  }) => {
    await page.goto("/");
    const hero = page.locator('[data-section="z1.home.hero"]');
    await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(hero.getByRole("link")).toHaveCount(1); // Send an Enquiry
    await expect(hero.getByRole("button")).toHaveCount(0);
    await expect(page.locator("form")).toHaveCount(0);
    await expect(page.locator("#enquiry")).toHaveCount(0);
  });

  test("faq teaser shows four featured questions", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("section[aria-labelledby='faq-teaser-heading']");
    await expect(section.getByRole("button")).toHaveCount(4);
  });
});
