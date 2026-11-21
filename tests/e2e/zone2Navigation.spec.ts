import { expect, test, type Page } from "@playwright/test";

const base = "/60th-wedding-thirukadaiyur";

const targets = [
  { label: "Home", path: base, h1: /60th, 70th & 80th wedding ceremonies at Thirukadaiyur/ },
  { label: "Services", path: `${base}/services`, h1: /^Our Services$/ },
  { label: "Celebrations", path: `${base}/ourworks`, h1: /^Celebrations$/ },
  { label: "Gallery", path: `${base}/gallery`, h1: /^Gallery$/ },
  { label: "About", path: `${base}/aboutus`, h1: /^About Iraivi Events$/ },
  { label: "Blog", path: `${base}/blog`, h1: /^Blog$/ },
  { label: "FAQs", path: `${base}/faqs`, h1: /^Frequently Asked Questions$/ },
];

async function nav(page: Page, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    return page.getByRole("dialog").getByRole("navigation");
  }
  return page.getByRole("banner").getByRole("navigation", { name: "Main navigation" });
}

test.describe("zone 2 navigation", () => {
  for (const target of targets) {
    test(`nav link "${target.label}" reaches ${target.path}`, async ({ page, isMobile }) => {
      await page.goto(target.path === `${base}/services` ? base : `${base}/services`);
      const menu = await nav(page, isMobile);
      await menu.getByRole("link", { name: target.label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${target.path}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(target.h1);
    });
  }

  test("the zone switcher and the footer's Back to Iraivi Events return to Zone 1", async ({
    page,
    isMobile,
  }) => {
    await page.goto(`${base}/faqs`);
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page
        .getByRole("dialog")
        .getByRole("link", { name: /^Iraivi Events/ })
        .click();
    } else {
      await page
        .getByRole("banner")
        .getByRole("button", { name: "Switch between Iraivi Events services" })
        .click();
      await page
        .getByRole("banner")
        .getByRole("link", { name: /^Iraivi Events/ })
        .last()
        .click();
    }
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("[data-zone='main']")).toHaveCount(1);

    await page.goto(`${base}/aboutus`);
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Back to Iraivi Events" })
      .click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("Zone 1 navigation still has no Zone 2 data attribute", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-zone='milestone']")).toHaveCount(0);
  });

  test("an unknown Zone 2 route shows the custom 404 page", async ({ page }) => {
    const response = await page.goto(`${base}/does-not-exist`);
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: "This page could not be found" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Go to home" })).toHaveAttribute("href", "/");
  });

  test("skip link and keyboard menu work in Zone 2", async ({ page, isMobile }) => {
    await page.goto(base);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).focus();
      await page.keyboard.press("Enter");
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    }
  });
});

test.describe("zone 2 seo", () => {
  const pages = [
    base,
    `${base}/services`,
    `${base}/ourworks`,
    `${base}/aboutus`,
    `${base}/contactus`,
    `${base}/blog`,
    `${base}/blog/60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide`,
    `${base}/faqs`,
    "/privacy-policy",
  ];

  test("every page has a unique title and description, canonical, Open Graph and noindex", async ({
    page,
  }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of pages) {
      await page.goto(path);
      const title = await page.title();
      const description = await page.locator("meta[name='description']").getAttribute("content");
      const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
      expect(title, path).toBeTruthy();
      expect(description, path).toBeTruthy();
      expect(new URL(canonical ?? "").pathname, path).toBe(path);
      expect(await page.locator("meta[property='og:title']").getAttribute("content"), path).toBe(
        title,
      );
      expect(await page.locator("meta[property='og:image']").getAttribute("content")).toMatch(
        /og-default\.png$/,
      );
      expect(await page.locator("meta[name='robots']").getAttribute("content"), path).toContain(
        "noindex",
      );
      titles.add(title);
      descriptions.add(description ?? "");
    }
    expect(titles.size).toBe(pages.length);
    expect(descriptions.size).toBe(pages.length);
  });

  test("inner pages have breadcrumb data; the home has LocalBusiness and no Review", async ({
    page,
  }) => {
    for (const path of pages.slice(1, 8)) {
      await page.goto(path);
      const blocks = (
        await page.locator("script[type='application/ld+json']").allTextContents()
      ).join("");
      expect(blocks, path).toContain('"@type":"BreadcrumbList"');
    }
    await page.goto(base);
    const home = (await page.locator("script[type='application/ld+json']").allTextContents()).join(
      "",
    );
    expect(home).toContain('"@type":"LocalBusiness"');
    expect(home).not.toContain('"@type":"Review"');
    expect(home).not.toContain("aggregateRating");
  });

  test("the sitemap lists the Zone 2 routes and every URL resolves", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
    for (const route of [
      base,
      `${base}/services`,
      `${base}/ourworks`,
      `${base}/aboutus`,
      `${base}/contactus`,
      `${base}/faqs`,
      `${base}/blog`,
      `${base}/blog/60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide`,
      "/privacy-policy",
    ]) {
      expect(urls, route).toContain(route);
    }
    expect(urls).toContain("/weddings");
    for (const url of urls) {
      expect((await request.get(url)).status(), url).toBe(200);
    }
  });
});
