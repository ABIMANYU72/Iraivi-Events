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
      "Let us help you plan your celebration",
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

  test("hero enquiry button jumps to the enquiry form", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Send an enquiry" })).toHaveAttribute(
      "href",
      "#enquiry",
    );
    await expect(page.locator("section#enquiry")).toHaveCount(1);
  });

  test("faq teaser shows four featured questions", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("section[aria-labelledby='faq-teaser-heading']");
    await expect(section.getByRole("button")).toHaveCount(4);
  });
});
