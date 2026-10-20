import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/services",
  "/ourworks",
  "/ourworks/sample-60th-wedding-ceremony",
  "/aboutus",
  "/contactus",
  "/blog",
  "/blog/choosing-an-event-planner",
  "/faqs",
];

test.describe("seo", () => {
  test("every page has a unique title, description, canonical and Open Graph tags", async ({
    page,
  }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of pages) {
      await page.goto(path);
      const title = await page.title();
      const description = await page.locator("meta[name='description']").getAttribute("content");
      const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
      const ogTitle = await page.locator("meta[property='og:title']").getAttribute("content");
      const ogImage = await page.locator("meta[property='og:image']").getAttribute("content");
      expect(title, path).toBeTruthy();
      expect(description, path).toBeTruthy();
      expect(new URL(canonical ?? "").pathname, path).toBe(path);
      expect(ogTitle, path).toBe(title);
      expect(ogImage, path).toMatch(/og-default\.png$/);
      titles.add(title);
      descriptions.add(description ?? "");
    }
    expect(titles.size).toBe(pages.length);
    expect(descriptions.size).toBe(pages.length);
  });

  test("exact titles for the main pages", async ({ page }) => {
    const expected: Record<string, string> = {
      "/": "Iraivi Events | Event Management in Mayiladuthurai & Thirukkadaiyur",
      "/services": "Our Services | Iraivi Events",
      "/ourworks": "Our Works | Iraivi Events",
      "/aboutus": "About Us | Iraivi Events",
      "/contactus": "Contact Us | Iraivi Events",
      "/blog": "Blog | Iraivi Events",
      "/faqs": "Frequently Asked Questions | Iraivi Events",
    };
    for (const [path, title] of Object.entries(expected)) {
      await page.goto(path);
      await expect(page, path).toHaveTitle(title);
    }
  });

  test("SITE_INDEXABLE=false gives noindex on pages and a disallow-all robots.txt", async ({
    page,
    request,
  }) => {
    for (const path of pages) {
      await page.goto(path);
      const robots = await page.locator("meta[name='robots']").getAttribute("content");
      expect(robots, path).toContain("noindex");
    }
    const robotsTxt = await (await request.get("/robots.txt")).text();
    expect(robotsTxt).toContain("Disallow: /");
    expect(robotsTxt).not.toContain("Sitemap:");
  });

  test("the sitemap lists only real routes", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
    expect(urls).toEqual(
      expect.arrayContaining([
        "/",
        "/services",
        "/ourworks",
        "/aboutus",
        "/contactus",
        "/faqs",
        "/blog",
        "/blog/choosing-an-event-planner",
        "/ourworks/sample-80th-wedding-ceremony",
      ]),
    );
    expect(urls.some((u) => u.startsWith("/weddings") || u.startsWith("/60th"))).toBe(false);
    for (const url of urls) {
      const response = await request.get(url);
      expect(response.status(), url).toBe(200);
    }
  });

  test("structured data: LocalBusiness on home and contact, no Review schema", async ({ page }) => {
    for (const path of ["/", "/contactus"]) {
      await page.goto(path);
      const blocks = (
        await page.locator("script[type='application/ld+json']").allTextContents()
      ).join("");
      expect(blocks, path).toContain('"@type":"LocalBusiness"');
      expect(blocks, path).toContain('"addressLocality":"Thirukkadaiyur"');
      expect(blocks, path).not.toContain('"Review"');
    }
    await page.goto("/services");
    const services = await page.locator("script[type='application/ld+json']").allTextContents();
    expect(services.join("")).toContain("BreadcrumbList");
  });
});
