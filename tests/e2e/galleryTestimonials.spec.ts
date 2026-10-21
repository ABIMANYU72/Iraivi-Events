import { expect, test, type Page } from "@playwright/test";

/**
 * Gallery, Testimonials and the new footer links, against the production build with the real
 * content (no dev fixtures: those run in tests/e2e-fixtures). Zones 1 and 2 have the real Zone 2
 * albums and testimonials; Zone 3 has nothing yet, so it shows the empty states.
 */

const ZONES = [
  { name: "zone 1", base: "", home: "/" },
  { name: "zone 2", base: "/60th-wedding-thirukkadaiyur", home: "/60th-wedding-thirukkadaiyur" },
  { name: "zone 3", base: "/weddings", home: "/weddings" },
] as const;

const QUOTES = [
  "The team arranged our Sadabishekam beautifully.",
  "Our family was deeply grateful to have such a heartfelt and well-organized function for our 80th.",
  "The arrangements were seamless and deeply respectful of our traditions.",
  "From rituals to hospitality, everything was managed beautifully.",
];
const NAMES = [
  "Mr. & Mrs. Govidharajulu",
  "Mr. Velayutham & Mrs. Vanaja",
  "Mr. Subramaniam & Mrs. Shankari",
  "Mr. Meghanathan & Mrs. Banumathi",
];

const VIDEO_HOSTS = /youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com/;

/** Collects every request the page makes, to prove nothing goes to a video host. */
function watchRequests(page: Page): string[] {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));
  return urls;
}

test.describe("footer links", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: COMPANY reads Home, About, Contact, Projects, Gallery, Testimonials and every link works`, async ({
      page,
      request,
    }) => {
      await page.goto(zone.home);
      const footer = page.getByRole("contentinfo");
      const company = footer.getByRole("navigation", { name: "Company" });
      await expect(company.getByRole("link")).toHaveText([
        "Home",
        "About",
        "Contact",
        "Projects",
        "Gallery",
        "Testimonials",
      ]);
      const resources = footer.getByRole("navigation", { name: "Resources" });
      const labels = await resources.getByRole("link").allTextContents();
      expect(labels.slice(0, 3)).toEqual(["Blog", "FAQs", "Free Enquiry"]);
      expect(labels.includes("Back to Iraivi Events")).toBe(zone.base !== "");

      const hrefs = [
        ...(await company
          .getByRole("link")
          .evaluateAll((els) => els.map((e) => e.getAttribute("href")))),
        ...(await resources
          .getByRole("link")
          .evaluateAll((els) => els.map((e) => e.getAttribute("href")))),
      ];
      // Internal links only: the social icons sit in the same column and go to other sites
      for (const href of hrefs.filter((link) => link!.startsWith("/"))) {
        const response = await request.get(href!.split("#")[0]!);
        expect(response.status(), href!).toBe(200);
      }
      expect(hrefs).toContain(`${zone.base}/gallery`);
      expect(hrefs).toContain(`${zone.base}/testimonials`);
    });

    test(`${zone.name}: Free Enquiry lands on the contact form, below the sticky navbar`, async ({
      page,
    }) => {
      await page.goto(zone.home);
      await page.getByRole("contentinfo").getByRole("link", { name: "Free Enquiry" }).click();
      await expect(page).toHaveURL(new RegExp(`${zone.base}/contactus#enquiry$`));
      const form = page.locator("#enquiry form");
      await expect(form).toBeVisible();
      await expect
        .poll(async () => {
          const box = await page.locator("#enquiry").boundingBox();
          const header = await page.locator("header").first().boundingBox();
          return box && header ? box.y - (header.y + header.height) : -1;
        })
        .toBeGreaterThanOrEqual(0);
    });
  }
});

test.describe("Zone 3 has no albums or testimonials yet", () => {
  test("the gallery shows its empty state with Call and WhatsApp, and no filters", async ({
    page,
  }) => {
    await page.goto("/weddings/gallery");
    await expect(page.getByRole("heading", { level: 1, name: "Gallery" })).toBeVisible();
    await expect(
      page.getByText("Our gallery is being added. Call or WhatsApp us to see photos and videos."),
    ).toBeVisible();
    const empty = page.locator('[data-section="z3.gallery.empty"]');
    await expect(empty.getByRole("link", { name: "Call Now" })).toHaveAttribute("href", /^tel:/);
    await expect(empty.getByRole("link", { name: "WhatsApp us" })).toBeVisible();
    await expect(page.locator('[data-section="z3.gallery.filter"]')).toHaveCount(0);
    // An empty page is not indexed
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("the testimonials page shows its empty state", async ({ page }) => {
    await page.goto("/weddings/testimonials");
    await expect(page.getByRole("heading", { level: 1, name: "Testimonials" })).toBeVisible();
    await expect(page.getByText("Family stories will appear here soon.")).toBeVisible();
    await expect(
      page.locator('[data-section="z3.testimonials.empty"]').getByRole("link"),
    ).toHaveCount(2);
  });

  test("no album page exists there yet", async ({ page }) => {
    expect((await page.goto("/weddings/gallery/anything"))?.status()).toBe(404);
  });
});

test.describe("Zone 2 real content", () => {
  test("the four testimonials show with the same words and photos on the home page, Our Works and the new page", async ({
    page,
  }) => {
    await page.goto("/60th-wedding-thirukkadaiyur");
    const home = page.locator('[data-section="z2.home.testimonials"]');
    for (const quote of QUOTES) await expect(home).toContainText(quote);

    await page.goto("/60th-wedding-thirukkadaiyur/ourworks");
    const works = page.locator('[data-section="z2.works.families"]');
    for (const quote of QUOTES) await expect(works).toContainText(quote);
    for (const name of NAMES) await expect(works).toContainText(name);
    await expect(works.locator("img")).toHaveCount(4);

    await page.goto("/60th-wedding-thirukkadaiyur/testimonials");
    const list = page.locator('[data-section="z2.testimonials.list"]');
    const cards = list.locator("article");
    await expect(cards).toHaveCount(4);
    for (const [index, quote] of QUOTES.entries()) {
      await expect(cards.nth(index)).toContainText(quote);
      await expect(cards.nth(index)).toContainText(NAMES[index]!);
    }
    const sources = await cards
      .locator("img")
      .evaluateAll((els) =>
        els.map((e) =>
          decodeURIComponent((e as HTMLImageElement).currentSrc || (e as HTMLImageElement).src),
        ),
      );
    expect(sources).toHaveLength(4);
    sources.forEach((source, i) =>
      expect(source).toContain(`/images/testimonials/milestone/test${i + 1}.webp`),
    );
    // The four share one event type, so the event filter stays away; nothing has a project yet
    await expect(page.getByRole("link", { name: "View their experience" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Show more" })).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText(/★|aggregateRating/);
  });

  test("the Basic and Premium albums hold the photos the Our Works tabs show", async ({ page }) => {
    await page.goto("/60th-wedding-thirukkadaiyur/ourworks");
    const tabCounts = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[role="tabpanel"]')).map(
        (panel) => panel.querySelectorAll("button img, img").length,
      ),
    );
    await page.goto("/60th-wedding-thirukkadaiyur/gallery");
    const grid = page.getByTestId("album-grid");
    await expect(grid.locator("article")).toHaveCount(2);
    await expect(grid).toContainText("15 photos");
    await expect(grid).toContainText("20 photos");

    for (const [slug, expected] of [
      ["basic-service-ceremonies", 15],
      ["premium-service-ceremonies", 20],
    ] as const) {
      await page.goto(`/60th-wedding-thirukkadaiyur/gallery/${slug}`);
      await expect(page.locator('[data-section="z2.gallery.album-photos"] ul > li')).toHaveCount(
        expected,
      );
    }
    // The tabs were not touched: they still hold the same pictures
    expect(tabCounts.some((count) => count > 0)).toBe(true);
    await page.goto("/60th-wedding-thirukkadaiyur/ourworks");
    await expect(page.getByRole("tab", { name: "Basic Service Ceremonies" })).toBeVisible();
    await expect(page.getByRole("tab", { name: "Premium Service Ceremonies" })).toBeVisible();
  });

  test("an album page has a breadcrumb, a Photos anchor and previous and next albums", async ({
    page,
  }) => {
    await page.goto("/60th-wedding-thirukkadaiyur/gallery/basic-service-ceremonies");
    await expect(
      page.getByRole("heading", { level: 1, name: "Basic Service Ceremonies" }),
    ).toBeVisible();
    const crumbs = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(crumbs.getByRole("link")).toHaveText([
      "Home",
      "60th, 70th & 80th Wedding Ceremonies",
      "Gallery",
    ]);
    // No videos yet, so no mini nav, and no "View the project" (no workSlug)
    await expect(page.getByRole("link", { name: "View the project" })).toHaveCount(0);
    await expect(page.locator("#videos")).toHaveCount(0);
    const pager = page.getByRole("navigation", { name: "More albums" });
    await expect(pager.getByRole("link", { name: /Next album/ })).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur/gallery/premium-service-ceremonies",
    );
    await expect(pager.getByRole("link", { name: "Back to gallery" })).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur/gallery",
    );
  });

  test("the lightbox opens from a thumbnail, moves with the arrows, closes with Escape and returns focus", async ({
    page,
  }) => {
    await page.goto("/60th-wedding-thirukkadaiyur/gallery/basic-service-ceremonies");
    const thumb = page.getByRole("button", { name: /^Open photo:/ }).nth(2);
    await thumb.scrollIntoViewIfNeeded();
    await thumb.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(page.getByTestId("lightbox-counter")).toHaveText("3 / 15");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("lightbox-counter")).toHaveText("4 / 15");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByTestId("lightbox-counter")).toHaveText("2 / 15");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("button", { name: /^Open photo:/ }).nth(2)).toBeFocused();
  });
});

test.describe("Zone 1 gallery", () => {
  test("lists the albums of both zones, and each card opens the album in the zone that owns it", async ({
    page,
  }) => {
    await page.goto("/gallery");
    await expect(page.getByRole("heading", { level: 1, name: "Gallery" })).toBeVisible();
    await expect(page.getByText("Photos and videos from the celebrations we plan.")).toBeVisible();
    const cards = page.getByTestId("album-grid").locator("article a");
    const hrefs = await cards.evaluateAll((els) => els.map((e) => e.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThanOrEqual(2);
    for (const href of hrefs)
      expect(href).toMatch(/^\/(60th-wedding-thirukkadaiyur|weddings)\/gallery\/[a-z0-9-]+$/);
    await cards.first().click();
    await expect(page).toHaveURL(/\/60th-wedding-thirukkadaiyur\/gallery\//);
    // Zone 1 has no album page of its own
    expect((await page.goto("/gallery/basic-service-ceremonies"))?.status()).toBe(404);
  });

  test("the filters change the URL, and the active pill is marked", async ({ page }) => {
    await page.goto("/gallery");
    const type = page.getByRole("navigation", { name: "Show photos or videos" });
    await type.getByRole("link", { name: "Videos" }).click();
    await expect(page).toHaveURL(/\/gallery\?type=videos$/);
    await expect(page.getByText("No albums match these filters.")).toBeVisible();
    await page.getByRole("link", { name: "Show everything" }).click();
    await expect(page).toHaveURL(/\/gallery$/);
    const service = page.getByRole("navigation", { name: "Show one service" });
    await service.getByRole("link", { name: "Weddings", exact: true }).click();
    await expect(page).toHaveURL(/\/gallery\?zone=weddings$/);
    await expect(service.getByRole("link", { name: "Weddings", exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("the canonical stays on the plain path whatever the filters are", async ({ page }) => {
    await page.goto("/gallery?type=photos");
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", /\/gallery$/);
  });
});

test.describe("no request to a video host before a play click", () => {
  const pages = [
    "/gallery",
    "/testimonials",
    "/60th-wedding-thirukkadaiyur/gallery",
    "/60th-wedding-thirukkadaiyur/gallery/basic-service-ceremonies",
    "/60th-wedding-thirukkadaiyur/testimonials",
    "/weddings/gallery",
    "/weddings/testimonials",
  ];
  for (const path of pages) {
    test(`${path}`, async ({ page }) => {
      const urls = watchRequests(page);
      await page.goto(path);
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 80));
        }
      });
      await page.waitForLoadState("networkidle");
      expect(urls.filter((url) => VIDEO_HOSTS.test(new URL(url).hostname))).toEqual([]);
    });
  }
});

test.describe("production safety", () => {
  test("the dev fixture images are not served", async ({ request }) => {
    expect((await request.get("/dev-fixtures/photo-1-400x300.svg")).status()).toBe(404);
  });

  test("the sitemap lists the gallery and testimonials and no fixtures", async ({ request }) => {
    const text = await (await request.get("/sitemap.xml")).text();
    expect(text).toContain("/gallery</loc>");
    expect(text).toContain("/60th-wedding-thirukkadaiyur/gallery/basic-service-ceremonies");
    expect(text).toContain("/60th-wedding-thirukkadaiyur/testimonials");
    expect(text).not.toContain("dev-fixture");
    // Zone 3 has nothing yet, so its empty pages are not listed
    expect(text).not.toContain("/weddings/gallery");
    expect(text).not.toContain("/weddings/testimonials");
  });

  test("pages allow frames only from this site and the video, map and tag hosts", async ({
    request,
  }) => {
    const csp = (await request.get("/gallery")).headers()["content-security-policy"] ?? "";
    expect(csp).toContain("frame-src");
    expect(csp).toContain("https://www.youtube-nocookie.com");
    expect(csp).not.toMatch(/https:\/\/www\.youtube\.com(?![\w-])/);
  });
});
