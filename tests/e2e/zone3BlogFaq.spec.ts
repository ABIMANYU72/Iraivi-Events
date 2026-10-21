import { expect, test } from "@playwright/test";

const posts = [
  {
    slug: "wedding-planning-timeline",
    title: "A Practical Wedding Planning Timeline for Families",
  },
  { slug: "how-to-set-a-wedding-budget", title: "How to Set a Wedding Budget and Keep to It" },
  {
    slug: "choosing-a-wedding-venue-checklist",
    title: "Choosing a Wedding Venue: A Practical Checklist",
  },
  {
    slug: "planning-the-wedding-day-schedule",
    title: "Planning the Wedding Day Schedule: Keeping Everyone on Time",
  },
];

test.describe("zone 3 blog", () => {
  test("index lists the four posts under the zone path", async ({ page }) => {
    await page.goto("/weddings/blog");
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
    await expect(page).toHaveTitle("Blog: Wedding Planning Guides | Iraivi Events");
    await expect(page.getByRole("article")).toHaveCount(4);
    await expect(page.getByRole("link", { name: posts[0]!.title })).toHaveAttribute(
      "href",
      `/weddings/blog/${posts[0]!.slug}`,
    );
  });

  for (const post of posts) {
    test(`post renders with Article data and a CTA: ${post.slug}`, async ({ page }) => {
      await page.goto(`/weddings/blog/${post.slug}`);
      await expect(page.getByRole("heading", { level: 1, name: post.title })).toBeVisible();
      await expect(page).toHaveTitle(`${post.title} | Iraivi Events`);
      const blocks = (
        await page.locator("script[type='application/ld+json']").allTextContents()
      ).join("");
      expect(blocks).toContain('"@type":"Article"');
      expect(blocks).toContain(`/weddings/blog/${post.slug}`);
      const cta = page.getByTestId("post-cta");
      await expect(cta).toContainText("Ready to plan? Call +91 99628 40408 or send an enquiry.");
      await expect(cta.getByRole("link", { name: "send an enquiry" })).toHaveAttribute(
        "href",
        "/weddings/contactus#enquiry",
      );
    });
  }

  test("Zone 1 and Zone 2 blogs are unaffected", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.getByRole("article")).toHaveCount(4);
    await page.goto("/60th-wedding-thirukkadaiyur/blog");
    await expect(page.getByRole("article")).toHaveCount(4);
    expect((await page.goto("/weddings/blog/choosing-an-event-planner"))?.status()).toBe(404);
    expect((await page.goto("/blog/wedding-planning-timeline"))?.status()).toBe(404);
    expect((await page.goto("/weddings/blog/nope"))?.status()).toBe(404);
  });
});

test.describe("zone 3 faqs", () => {
  test("groups the 17 questions in four categories with FAQPage data", async ({ page }) => {
    await page.goto("/weddings/faqs");
    await expect(
      page.getByRole("heading", { level: 1, name: "Frequently Asked Questions" }),
    ).toBeVisible();
    await expect(page).toHaveTitle("Wedding Planning FAQs | Iraivi Events");
    for (const category of ["Booking", "Services", "Families and customs", "General"]) {
      await expect(
        page.locator("main").getByRole("heading", { level: 2, name: category, exact: true }),
      ).toBeVisible();
    }
    await expect(page.locator("main button[aria-expanded]")).toHaveCount(17);
    const blocks = (
      await page.locator("script[type='application/ld+json']").allTextContents()
    ).join("");
    expect(blocks).toContain('"@type":"FAQPage"');
    expect((blocks.match(/"@type":"Question"/g) ?? []).length).toBe(17);
  });

  test("deep link opens the right item", async ({ page }) => {
    await page.goto("/weddings/faqs#q-customs");
    await expect(
      page.getByRole("button", { name: "Will you follow our families' customs?" }),
    ).toHaveAttribute("aria-expanded", "true");
    await expect(
      page
        .getByText("Your customs and your priest's timings guide the ceremony, and we arrange")
        .first(),
    ).toBeVisible();
  });

  test("the Milestone Weddings answer links to Zone 2", async ({ page }) => {
    await page.goto("/weddings/faqs#q-milestone");
    const panel = page.getByRole("region", {
      name: "Do you also plan 60th, 70th and 80th wedding ceremonies?",
    });
    await expect(panel.getByRole("link", { name: "Visit Milestone Weddings" })).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur",
    );
  });

  test("the page ends with the shared CTA", async ({ page }) => {
    await page.goto("/weddings/faqs");
    await expect(
      page.getByRole("heading", { name: "Dreaming of your wedding day? Ask us anything." }),
    ).toBeVisible();
    await expect(
      page.getByText("A rough idea is enough. We will help you with the rest."),
    ).toBeVisible();
  });
});
