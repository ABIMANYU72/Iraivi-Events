import { expect, test } from "@playwright/test";

test.describe("blog hub", () => {
  test("lists every Milestone and Weddings guide under one heading", async ({ page }) => {
    await page.goto("/blog");
    await expect(
      page.getByRole("heading", { level: 1, name: "Guides for every celebration" }),
    ).toBeVisible();
    await expect(page.locator('[data-section="z1.blog.list"] [data-card="milestone"]')).toHaveCount(
      11,
    );
    await expect(page.locator('[data-section="z1.blog.list"] [data-card="weddings"]')).toHaveCount(
      6,
    );
  });

  test("the zone switch and search narrow the list", async ({ page }) => {
    await page.goto("/blog");
    const list = page.locator('[data-section="z1.blog.list"]');
    await page.waitForLoadState("networkidle");
    await list.getByRole("button", { name: /^Weddings/ }).click();
    await expect(list.locator("[data-card]")).toHaveCount(6);
    await list.getByRole("button", { name: /^All guides/ }).click();
    await list.getByRole("searchbox").fill("homam");
    await expect(list.locator("[data-card]")).not.toHaveCount(0);
    await list.getByRole("searchbox").fill("zzzz");
    await expect(list.getByText("No guides match that search")).toBeVisible();
  });

  test("a card opens its guide in the right zone", async ({ page }) => {
    await page.goto("/blog");
    await page.locator('[data-card="weddings"] a').first().click();
    await expect(page).toHaveURL(/\/weddings\/blog\//);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("the main blog has no posts of its own", async ({ page }) => {
    const response = await page.goto("/blog/not-a-post");
    expect(response?.status()).toBe(404);
    expect((await page.goto("/blog/choosing-an-event-planner"))?.status()).toBe(404);
  });
});

test.describe("faqs", () => {
  test("groups questions by category with FAQPage structured data", async ({ page }) => {
    await page.goto("/faqs");
    await expect(
      page.getByRole("heading", { level: 1, name: "Frequently Asked Questions" }),
    ).toBeVisible();
    for (const category of ["Booking", "Services", "General"]) {
      await expect(
        page.locator("main").getByRole("heading", { level: 2, name: category, exact: true }),
      ).toBeVisible();
    }
    await expect(page.locator("main button[aria-expanded]")).toHaveCount(15);
    const blocks = await page.locator("script[type='application/ld+json']").allTextContents();
    expect(blocks.join("")).toContain('"@type":"FAQPage"');
  });

  test("deep link opens the right item", async ({ page }) => {
    await page.goto("/faqs#q-quote");
    const trigger = page.getByRole("button", { name: "Will I get a quote before I commit?" });
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("Every celebration is different")).toBeVisible();
    await expect(page.getByRole("button", { name: "How do I enquire or book?" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  test("hash change while on the page opens another item", async ({ page }) => {
    await page.goto("/faqs");
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => {
      window.location.hash = "q-area";
    });
    await expect(page.getByRole("button", { name: "Which areas do you serve?" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
});
