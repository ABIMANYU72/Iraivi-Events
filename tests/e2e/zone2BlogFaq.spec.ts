import { expect, test } from "@playwright/test";

const base = "/60th-wedding-thirukkadaiyur";

const posts = [
  {
    slug: "plan-60th-wedding-ceremony-thirukkadaiyur",
    title: "How to Plan a 60th Wedding Ceremony at Thirukkadaiyur: A Step-by-Step Guide",
  },
  {
    slug: "60th-70th-80th-wedding-ceremonies-explained",
    title:
      "60th, 70th and 80th Wedding Ceremonies: Shashtiapthapoorthi, Bheema Ratha Shanthi and Sadabishekam",
  },
  {
    slug: "questions-before-booking-ceremony-planner-thirukkadaiyur",
    title: "Questions to Ask Before Booking a Ceremony Planner at Thirukkadaiyur",
  },
  {
    slug: "planning-parents-ceremony-from-another-city",
    title: "Planning Your Parents' Ceremony From Another City: A Guide for Children",
  },
];

test.describe("zone 2 blog", () => {
  test("index lists the four posts under the zone path", async ({ page }) => {
    await page.goto(`${base}/blog`);
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
    await expect(page).toHaveTitle(
      "Blog: Planning 60th, 70th & 80th Wedding Ceremonies | Iraivi Events",
    );
    await expect(page.getByRole("article")).toHaveCount(4);
    await expect(page.getByRole("link", { name: posts[0]!.title })).toHaveAttribute(
      "href",
      `${base}/blog/${posts[0]!.slug}`,
    );
  });

  for (const post of posts) {
    test(`post renders with Article data and a CTA: ${post.slug}`, async ({ page }) => {
      await page.goto(`${base}/blog/${post.slug}`);
      await expect(page.getByRole("heading", { level: 1, name: post.title })).toBeVisible();
      await expect(page).toHaveTitle(`${post.title} | Iraivi Events`);
      const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
      expect(canonical).toMatch(new RegExp(`${base}/blog/${post.slug}$`));
      const blocks = (
        await page.locator("script[type='application/ld+json']").allTextContents()
      ).join("");
      expect(blocks).toContain('"@type":"Article"');
      expect(blocks).toContain(`${base}/blog/${post.slug}`);

      const cta = page.getByTestId("post-cta");
      await expect(cta).toContainText("Ready to plan? Call +91 99628 40408 or send an enquiry.");
      await expect(cta.getByRole("link", { name: "send an enquiry" })).toHaveAttribute(
        "href",
        `${base}/contactus#enquiry`,
      );
      await expect(cta.getByRole("link", { name: "+91 99628 40408" })).toHaveAttribute(
        "href",
        "tel:+919962840408",
      );
    });
  }

  test("the CTA link reaches this zone's enquiry form", async ({ page }) => {
    await page.goto(`${base}/blog/${posts[0]!.slug}`);
    await page.getByTestId("post-cta").getByRole("link", { name: "send an enquiry" }).click();
    await expect(page).toHaveURL(new RegExp(`${base}/contactus#enquiry$`));
    await expect(page.locator("#enquiry")).toBeInViewport();
  });

  test("unknown post is a 404 and Zone 1 blog is unaffected", async ({ page }) => {
    expect((await page.goto(`${base}/blog/not-a-post`))?.status()).toBe(404);
    expect((await page.goto(`${base}/blog/choosing-an-event-planner`))?.status()).toBe(404);
    await page.goto("/blog");
    await expect(page.getByRole("article")).toHaveCount(4);
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
    expect((await page.goto("/blog/choosing-an-event-planner"))?.status()).toBe(200);
  });
});

test.describe("zone 2 faqs", () => {
  test("groups the 18 questions in four categories with FAQPage data", async ({ page }) => {
    await page.goto(`${base}/faqs`);
    await expect(
      page.getByRole("heading", { level: 1, name: "Frequently Asked Questions" }),
    ).toBeVisible();
    await expect(page).toHaveTitle("Frequently Asked Questions | Iraivi Events");
    for (const category of ["Booking", "Ceremonies", "Arrangements", "General"]) {
      await expect(
        page.locator("main").getByRole("heading", { level: 2, name: category, exact: true }),
      ).toBeVisible();
    }
    await expect(page.locator("main button[aria-expanded]")).toHaveCount(18);
    const blocks = (
      await page.locator("script[type='application/ld+json']").allTextContents()
    ).join("");
    expect(blocks).toContain('"@type":"FAQPage"');
    expect((blocks.match(/"@type":"Question"/g) ?? []).length).toBe(18);
  });

  test("deep link opens the right item", async ({ page }) => {
    await page.goto(`${base}/faqs#q-options`);
    await expect(
      page.getByRole("button", { name: "What are the arrangement options?" }),
    ).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText(/Oru Kaalam or Irandu Kaalam/)).toBeVisible();
  });

  test("the page ends with the shared CTA", async ({ page }) => {
    await page.goto(`${base}/faqs`);
    await expect(
      page.getByRole("heading", { name: "Planning your parents' ceremony? Ask us anything." }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Share your date, guests and traditions, and we will send a personalised plan.",
      ),
    ).toBeVisible();
  });
});
