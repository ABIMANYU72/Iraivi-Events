import { expect, test } from "@playwright/test";

const posts = [
  {
    slug: "milestone-wedding-planning-timeline",
    title: "A Practical Timeline for Planning a Milestone Wedding Celebration",
  },
  {
    slug: "choosing-an-event-planner",
    title: "8 Questions to Ask Before You Book an Event Planner",
  },
  {
    slug: "celebrations-with-elders-comfort-checklist",
    title: "Planning Celebrations With Elders in Mind: A Comfort Checklist",
  },
  {
    slug: "guests-travelling-from-other-cities",
    title: "Hosting Guests Who Travel From Other Cities: A Simple Guide",
  },
];

test.describe("blog", () => {
  test("index lists all four posts", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(4);
  });

  for (const post of posts) {
    test(`post renders with metadata: ${post.slug}`, async ({ page }) => {
      await page.goto(`/blog/${post.slug}`);
      await expect(page.getByRole("heading", { level: 1, name: post.title })).toBeVisible();
      await expect(page).toHaveTitle(`${post.title} | Iraivi Events`);
      const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
      expect(canonical).toMatch(new RegExp(`/blog/${post.slug}$`));
      const ogType = await page.locator("meta[property='og:type']").getAttribute("content");
      expect(ogType).toBe("article");
      const blocks = await page.locator("script[type='application/ld+json']").allTextContents();
      expect(blocks.join("")).toContain('"@type":"Article"');
      await expect(page.getByText("By Iraivi Events Team")).toBeVisible();
    });
  }

  test("unknown post is a 404", async ({ page }) => {
    const response = await page.goto("/blog/not-a-post");
    expect(response?.status()).toBe(404);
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
