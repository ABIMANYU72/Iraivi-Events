import { expect, test } from "@playwright/test";

const base = "/60th-wedding-thirukadaiyur";

const posts = [
  {
    slug: "60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide",
    title: "Complete Guide to 60th Marriage (Shashtiabdapoorthi) at Thirukadaiyur",
    seoTitle: "60th Marriage at Thirukadaiyur: Procedure, Cost & Guide",
  },
  {
    slug: "70th-marriage-thirukadaiyur-bheema-ratha-shanthi",
    title: "70th Marriage at Thirukadaiyur: Complete Guide to Bheema Ratha Shanthi",
    seoTitle: "70th Marriage (Bheema Ratha Shanthi) at Thirukadaiyur Guide",
  },
  {
    slug: "80th-marriage-thirukadaiyur-sathabhishekam",
    title: "80th Marriage at Thirukadaiyur: Complete Guide to Sathabhishekam",
    seoTitle: "80th Marriage (Sathabhishekam) at Thirukadaiyur: Planning Guide",
  },
  {
    slug: "shashtiabdapoorthi-vs-bheema-ratha-shanthi-vs-sathabhishekam",
    title: "60th vs 70th vs 80th Marriage: Differences, Ages and Which Ceremony to Choose",
    seoTitle: "60th vs 70th vs 80th Marriage: Which Ceremony & Age?",
  },
  {
    slug: "thirukadaiyur-ceremony-checklist",
    title: "Thirukadaiyur Ceremony Checklist: What to Book, Carry and Confirm",
    seoTitle: "Thirukadaiyur Marriage Ceremony Checklist: Book Before You Travel",
  },
  {
    slug: "where-to-stay-thirukadaiyur-family-function",
    title: "Where to Stay in Thirukadaiyur: Rooms, Cottages and Family Accommodation Tips",
    seoTitle: "Where to Stay in Thirukadaiyur: Rooms, Cottages & Tips",
  },
  {
    slug: "thirukadaiyur-function-catering-20-50-100-guests",
    title: "Thirukadaiyur Catering: Food Plans for 20, 50 and 100 Guests",
    seoTitle: "Thirukadaiyur Catering: Food for 20, 50 & 100 Guests",
  },
  {
    slug: "thirukadaiyur-booking-timeline-how-early",
    title: "How Early Should You Book a Thirukadaiyur Ceremony? A Complete Planning Timeline",
    seoTitle: "How Early to Book Thirukadaiyur Ceremony: Planning Timeline",
  },
  {
    slug: "60th-marriage-thirukadaiyur-nri-families",
    title: "60th Marriage at Thirukadaiyur for NRI Families: How to Plan from Abroad",
    seoTitle: "60th Marriage at Thirukadaiyur for NRI Families: Plan Abroad",
  },
  {
    slug: "thirukadaiyur-homams-explained-ayush-mrityunjaya-navagraha",
    title: "Understanding the Homams at Thirukadaiyur: A Simple Guide for Families",
    seoTitle: "Homams at Thirukadaiyur Explained: Ayush, Mrityunjaya & More",
  },
  {
    slug: "thirukadaiyur-temple-story-markandeya-yama",
    title: "The Story of Thirukadaiyur: Markandeya, Yama and Why Families Come Here",
    seoTitle: "Thirukadaiyur Temple Story: Markandeya, Yama & Longevity",
  },
];

test.describe("zone 2 blog", () => {
  test("index lists the posts under the zone path", async ({ page }) => {
    await page.goto(`${base}/blog`);
    await expect(page.getByRole("heading", { level: 1, name: "Blog" })).toBeVisible();
    await expect(page).toHaveTitle(
      "Blog: Planning 60th, 70th & 80th Wedding Ceremonies | Iraivi Events",
    );
    await expect(page.getByRole("article")).toHaveCount(11);
    await expect(page.getByRole("link", { name: posts[0]!.title })).toHaveAttribute(
      "href",
      `${base}/blog/${posts[0]!.slug}`,
    );
  });

  for (const post of posts) {
    test(`post renders with Article data and a CTA: ${post.slug}`, async ({ page }) => {
      await page.goto(`${base}/blog/${post.slug}`);
      await expect(page.getByRole("heading", { level: 1, name: post.title })).toBeVisible();
      await expect(page).toHaveTitle(`${post.seoTitle} | Iraivi Events`);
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
    await expect(
      page.getByRole("heading", { level: 1, name: "Guides for every celebration" }),
    ).toBeVisible();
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
