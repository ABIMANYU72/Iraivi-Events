import { expect, test, type Page } from "@playwright/test";

/**
 * Gallery, Testimonials and the new footer links, against the production build with the real
 * content (no dev fixtures: those run in tests/e2e-fixtures). Zones 1 and 2 have the real Zone 2
 * albums and testimonials; Zone 3 has nothing yet, so it shows the empty states.
 */

const ZONES = [
  { name: "zone 1", base: "", home: "/" },
  { name: "zone 2", base: "/60th-wedding-thirukadaiyur", home: "/60th-wedding-thirukadaiyur" },
  { name: "zone 3", base: "/weddings", home: "/weddings" },
] as const;

const QUOTES = [1, 2, 3, 4, 5].map((n) => `The testimonial for Function ${n} will be shared here.`);
const NAMES = [1, 2, 3, 4, 5].map((n) => `Function ${n} couple`);

const VIDEO_HOSTS = /youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com/;

/** Collects every request the page makes, to prove nothing goes to a video host. */
function watchRequests(page: Page): string[] {
  const urls: string[] = [];
  page.on("request", (request) => urls.push(request.url()));
  return urls;
}

test.describe("footer links", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: COMPANY reads Home, About, Contact, Celebrations, Gallery, Testimonials and every link works`, async ({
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
        "Celebrations",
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

test.describe("Zone 3 has no gallery items yet", () => {
  test("the gallery shows its empty state with Call and WhatsApp, and no nav or carousel", async ({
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
    await expect(page.locator('[data-section="z3.gallery.nav"]')).toHaveCount(0);
    await expect(page.locator('[aria-roledescription="carousel"]')).toHaveCount(0);
    // An empty page is not indexed
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("the testimonials page lists the four celebration testimonials", async ({ page }) => {
    await page.goto("/weddings/testimonials");
    await expect(page.getByRole("heading", { level: 1, name: "Testimonials" })).toBeVisible();
    await expect(page.locator("#wedding-function-1")).toBeAttached();
    await expect(page.locator("#wedding-function-4")).toBeAttached();
  });
});

test.describe("old album addresses", () => {
  for (const [from, to] of [
    ["/gallery/basic-service-ceremonies", "/gallery"],
    [
      "/60th-wedding-thirukadaiyur/gallery/basic-service-ceremonies",
      "/60th-wedding-thirukadaiyur/gallery",
    ],
    ["/weddings/gallery/anything", "/weddings/gallery"],
  ] as const) {
    test(`${from} goes to ${to} with a 301`, async ({ request, page }) => {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(301);
      expect(response.headers()["location"]).toBe(to);
      await page.goto(from);
      await expect(page).toHaveURL(new RegExp(`${to}$`));
      await expect(page.getByRole("heading", { level: 1, name: "Gallery" })).toBeVisible();
    });
  }
});

test.describe("Zone 2 real content", () => {
  test("the five placeholder testimonials show on the home page and the Testimonials page, and the Celebrations buttons link to them", async ({
    page,
  }) => {
    await page.goto("/60th-wedding-thirukadaiyur/testimonials");
    const list = page.locator('[data-section="z2.testimonials.list"]');
    const cards = list.locator("article");
    await expect(cards).toHaveCount(5);
    for (const [index, quote] of QUOTES.entries()) {
      await expect(cards.nth(index)).toContainText(quote);
      await expect(cards.nth(index)).toContainText(NAMES[index]!);
      await expect(page.locator(`#function-${index + 1}`)).toHaveCount(1);
    }

    await page.goto("/60th-wedding-thirukadaiyur/ourworks");
    const buttons = page.getByRole("link", { name: "View their testimonial" });
    await expect(buttons).toHaveCount(5);
    await expect(buttons.first()).toHaveAttribute(
      "href",
      "/60th-wedding-thirukadaiyur/testimonials#function-1",
    );
    // The four share one event type, so the event filter stays away; nothing has a project yet
    await expect(page.getByRole("link", { name: "View their experience" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Show more" })).toHaveCount(0);
    await expect(page.locator("main")).not.toContainText(/★|aggregateRating/);
  });

  test("the Zone 2 gallery has Basic and Premium buttons that show only their own photos by category", async ({
    page,
  }) => {
    await page.goto("/60th-wedding-thirukadaiyur/gallery");
    await expect(page.getByRole("tab", { name: "Basic" })).toHaveAttribute("aria-selected", "true");
    const basic = page.getByRole("tabpanel", { name: "Basic" });
    await expect(basic.locator("section[data-service]")).toHaveCount(4);
    await expect(
      basic.getByRole("heading", { level: 2, name: "Hall and Decoration" }),
    ).toBeVisible();
    await expect(basic.getByText("Premium", { exact: true })).toHaveCount(0);
    await page.getByRole("tab", { name: "Premium" }).click();
    const premium = page.getByRole("tabpanel", { name: "Premium" });
    await expect(premium).toBeVisible();
    await expect(basic).toBeHidden();
    await expect(premium.locator("section[data-service]")).toHaveCount(5);
    await expect(page.locator('[data-sticky="true"]')).toHaveCount(0);
  });

  test("?level=premium opens Premium and the canonical stays plain", async ({ page }) => {
    await page.goto("/60th-wedding-thirukadaiyur/gallery?level=premium");
    await expect(page.getByRole("tab", { name: "Premium" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", /\/gallery$/);
  });
});

test.describe("Zone 1 gallery", () => {
  test("shows the two groups, with Zone 2's services as they appear in its own Gallery", async ({
    page,
  }) => {
    await page.goto("/gallery");
    await expect(page.getByRole("heading", { level: 1, name: "Gallery" })).toBeVisible();
    await expect(
      page.getByText("Photos and videos from the celebrations we plan, organised by service."),
    ).toBeVisible();
    const milestone = page.locator("#milestone-weddings");
    await expect(milestone).toHaveAttribute("data-zone", "milestone");
    await expect(
      milestone.getByRole("heading", { level: 2, name: "Milestone Weddings (60th, 70th, 80th)" }),
    ).toBeVisible();
    await expect(
      milestone.getByRole("link", { name: "Open in Milestone Weddings" }),
    ).toHaveAttribute("href", "/60th-wedding-thirukadaiyur/gallery");
    const grouped = await milestone
      .locator("section[data-service]")
      .evaluateAll((els) => els.map((e) => e.id));
    expect(grouped).toEqual([
      "hall-and-decoration-milestone",
      "pooja-and-rituals-milestone",
      "procession-and-temple-milestone",
      "stay-and-rooms-milestone",
      "music-and-portraits-milestone",
    ]);
    // The Weddings group has no content yet
    const weddings = page.locator("#weddings");
    await expect(weddings).toHaveAttribute("data-zone", "weddings");
    await expect(
      weddings.getByText(
        "Our Weddings gallery is being added. Call or WhatsApp us to see photos and videos.",
      ),
    ).toBeVisible();
    await expect(weddings.getByRole("link", { name: "Open in Weddings" })).toHaveAttribute(
      "href",
      "/weddings/gallery",
    );
  });

  test("the sticky nav has the two group anchors and the pills of the group in view", async ({
    page,
  }) => {
    await page.goto("/gallery");
    const nav = page.getByRole("navigation", { name: "Gallery services" });
    await expect(
      nav.getByRole("link", { name: "Milestone Weddings", exact: true }),
    ).toHaveAttribute("href", "#milestone-weddings");
    await expect(nav.getByRole("link", { name: "Weddings", exact: true })).toHaveAttribute(
      "href",
      "#weddings",
    );
    await expect(nav.getByRole("link", { name: "Hall and Decoration" })).toHaveAttribute(
      "href",
      "#hall-and-decoration-milestone",
    );
  });

  test("the canonical is /gallery", async ({ page }) => {
    await page.goto("/gallery");
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", /\/gallery$/);
  });
});

test.describe("no request to a video host before a play click", () => {
  const pages = [
    "/gallery",
    "/testimonials",
    "/60th-wedding-thirukadaiyur/gallery",
    "/60th-wedding-thirukadaiyur/testimonials",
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
    expect(text).toContain("/60th-wedding-thirukadaiyur/gallery</loc>");
    // There are no album pages
    expect(text).not.toMatch(/\/gallery\/[^<]+<\/loc>/);
    expect(text).toContain("/60th-wedding-thirukadaiyur/testimonials");
    expect(text).not.toContain("dev-fixture");
    // Zone 3 has testimonials but no gallery photos yet, so only its testimonials are listed
    expect(text).not.toContain("/weddings/gallery");
    expect(text).toContain("/weddings/testimonials");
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
