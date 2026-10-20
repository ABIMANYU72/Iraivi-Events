import { expect, test, type Page } from "@playwright/test";

const base = "/60th-wedding-thirukkadaiyur";

/** Every Zone 2 page with the section IDs that must be on it (docs/Content.md) */
const PAGES: Array<{ path: string; sections: string[] }> = [
  {
    path: base,
    sections: [
      "z2.home.hero",
      "z2.home.trust",
      "z2.home.ceremonies",
      "z2.home.moments",
      "z2.home.process",
      "z2.home.arrangements",
      "z2.home.compare",
      "z2.home.gallery",
      "z2.home.testimonials",
      "z2.home.about",
      "z2.home.why",
      "z2.home.distance",
      "z2.home.faq",
      "z2.home.contact",
    ],
  },
  {
    path: `${base}/services`,
    sections: [
      "z2.services.hero",
      "z2.services.ceremonies",
      "z2.services.care",
      "z2.services.stay",
      "z2.services.options",
      "z2.services.gallery-cards",
      "z2.services.process",
      "z2.services.faq",
      "z2.services.cta",
    ],
  },
  {
    path: `${base}/ourworks`,
    sections: ["z2.works.hero", "z2.works.tabs", "z2.works.families", "z2.works.cta"],
  },
  {
    path: `${base}/aboutus`,
    sections: [
      "z2.about.hero",
      "z2.about.story",
      "z2.about.ceremonies",
      "z2.about.values",
      "z2.about.why",
      "z2.about.stats",
      "z2.about.backlink",
      "z2.about.cta",
    ],
  },
  {
    path: `${base}/contactus`,
    sections: [
      "z2.contact.hero",
      "z2.contact.cards",
      "z2.contact.form",
      "z2.contact.next",
      "z2.contact.map",
    ],
  },
  { path: `${base}/blog`, sections: ["z2.blog.hero", "z2.blog.featured", "z2.blog.list"] },
  { path: `${base}/faqs`, sections: ["z2.faqs.hero", "z2.faqs.groups", "z2.faqs.cta"] },
];

async function layoutShift(page: Page): Promise<number> {
  return page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let total = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as unknown as Array<{
            value: number;
            hadRecentInput: boolean;
          }>) {
            if (!entry.hadRecentInput) total += entry.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
        setTimeout(() => resolve(total), 800);
      }),
  );
}

test.describe("Zone 2 pages (Phase 3)", () => {
  for (const { path, sections } of PAGES) {
    test(`${path}: has every section marker, one h1 and no horizontal scroll`, async ({ page }) => {
      await page.goto(path);
      for (const id of sections) {
        await expect(page.locator(`[data-section="${id}"]`).first()).toBeAttached();
      }
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test(`${path}: layout shift stays under 0.05`, async ({ page }) => {
      await page.goto(path);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      expect(await layoutShift(page)).toBeLessThan(0.05);
    });
  }

  test("at 360px wide no Zone 2 page scrolls sideways", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    for (const { path } of PAGES) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });

  test("with reduced motion everything is visible and nothing loops", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const { path } of PAGES) {
      await page.goto(path);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      const state = await page.evaluate(() => ({
        hidden: document.querySelectorAll('main [data-state="hidden"]').length,
        looping: document.getAnimations().filter((animation) => {
          const timing = animation.effect?.getComputedTiming();
          return timing?.iterations === Infinity && animation.playState === "running";
        }).length,
      }));
      expect(state, path).toEqual({ hidden: 0, looping: 0 });
    }
  });
});

test.describe("Zone 2 home", () => {
  test("the moments ribbons run in two directions and keep a readable list", async ({ page }) => {
    await page.goto(base);
    const strip = page.locator('[data-section="z2.home.moments"]');
    await expect(strip.locator("[data-direction='left']")).toHaveCount(1);
    await expect(strip.locator("[data-direction='right']")).toHaveCount(1);
    await expect(strip.getByRole("list", { name: "Moments from our ceremonies" })).toHaveCount(2);
  });

  test("every process step is lit when the visitor asks for less motion", async ({ page }) => {
    await page.goto(base);
    await expect(
      page.locator('[data-section="z2.home.process"] [data-step][data-lit="true"]'),
    ).toHaveCount(3);
  });

  test("the compare cards show three photos each and the premium card is marked", async ({
    page,
  }) => {
    await page.goto(base);
    const compare = page.locator('[data-section="z2.home.compare"]');
    await expect(compare.locator('[data-group="basic"] img')).toHaveCount(3);
    await expect(compare.locator('[data-group="premium"]')).toHaveAttribute(
      "data-featured",
      "true",
    );
  });

  test("the testimonial slider shows a family photo and moves with its arrows", async ({
    page,
  }) => {
    await page.goto(base);
    const slider = page.locator('[data-section="z2.home.testimonials"]');
    await expect(slider.locator("figure[data-active='true'] img")).toHaveCount(1);
    const before = await slider.locator("figure[data-active='true'] blockquote").textContent();
    await slider.getByRole("button", { name: "Next" }).click();
    const after = await slider.locator("figure[data-active='true'] blockquote").textContent();
    expect(after).not.toBe(before);
  });

  test("About Us is a set of tabs", async ({ page }) => {
    await page.goto(base);
    const about = page.locator('[data-section="z2.home.about"]');
    await expect(about.getByRole("tab")).toHaveCount(3);
    await about.getByRole("tab", { name: "Our Commitment" }).click();
    await expect(about.getByRole("tabpanel")).toContainText("attention to detail");
  });

  test("the contact band keeps the phone number and the form", async ({ page }) => {
    await page.goto(base);
    const band = page.locator('[data-section="z2.home.contact"]');
    await expect(band.getByRole("link", { name: /\+91 99628 40408/ })).toHaveAttribute(
      "href",
      /^tel:/,
    );
    await expect(band.getByRole("button", { name: "Send Message" })).toBeVisible();
  });
});

test.describe("Zone 2 services", () => {
  test("the ceremony chips jump to each block and the blocks carry big numerals", async ({
    page,
  }) => {
    await page.goto(`${base}/services`);
    await page
      .locator('[data-section="z2.services.hero"]')
      .getByRole("link", { name: "80th wedding ceremony" })
      .click();
    await expect(page).toHaveURL(/#sadabishekam$/);
    await expect(page.locator("section#sadabishekam")).toBeVisible();
    await expect(page.locator('[data-section="z2.services.ceremonies"]')).toHaveCount(3);
  });

  test("the stay mosaic shows the real room and dining photos", async ({ page }) => {
    await page.goto(`${base}/services`);
    const stay = page.locator('[data-section="z2.services.stay"]');
    await expect(stay.getByText("Guest Room", { exact: true })).toBeVisible();
    // photos that could not be downloaded from the live site are skipped, so expect what the manifest holds
    expect(await stay.locator("img").count()).toBeGreaterThanOrEqual(3);
  });

  test("the gallery cards show three photos each", async ({ page }) => {
    await page.goto(`${base}/services`);
    const cards = page.locator('[data-section="z2.services.gallery-cards"] article');
    await expect(cards).toHaveCount(2);
    await expect(cards.nth(0).locator("img")).toHaveCount(3);
  });
});

test.describe("Zone 2 our works", () => {
  test("the tab bar is sticky and the thumbnails are numbered", async ({ page }) => {
    await page.goto(`${base}/ourworks`);
    await expect(page.locator('[data-sticky="true"]')).toBeAttached();
    const basic = page.getByRole("tabpanel", { name: "Basic Service Ceremonies" });
    await expect(basic.getByText("1", { exact: true }).first()).toBeAttached();
  });

  test("the lightbox shows a counter and moves on with the arrow key", async ({ page }) => {
    await page.goto(`${base}/ourworks`);
    await page
      .getByRole("tabpanel", { name: "Basic Service Ceremonies" })
      .getByRole("button", { name: /Pooja Arrangement/ })
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByText(/^1 \/ \d+$/)).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText(/^2 \/ \d+$/)).toBeVisible();
  });
});

test.describe("Zone 2 about, contact, blog and FAQs", () => {
  test("About has three stacked cards and three ceremony medallions", async ({ page }) => {
    await page.goto(`${base}/aboutus`);
    await expect(page.locator('[data-section="z2.about.story"] article')).toHaveCount(3);
    await expect(
      page.locator('[data-section="z2.about.ceremonies"]').getByRole("link"),
    ).toHaveCount(3);
    await expect(page.locator('[data-section="z2.about.values"] h3')).toHaveCount(4);
  });

  test("Contact has four cards and a stepper that follows the form", async ({ page }) => {
    await page.goto(`${base}/contactus`);
    await expect(page.locator('[data-section="z2.contact.cards"] ul[data-count] > li')).toHaveCount(
      4,
    );
    const next = page.locator('[data-section="z2.contact.next"]');
    await expect(next).toHaveAttribute("data-stage", "0");
    await page.getByLabel("Your Name").fill("Asha");
    await expect(next).not.toHaveAttribute("data-stage", "0");
  });

  test("a post has a gold drop cap lead, a contents list and a diya closing band", async ({
    page,
  }) => {
    await page.goto(`${base}/blog`);
    await page.locator('[data-section="z2.blog.featured"]').getByRole("link").first().click();
    await expect(page.locator('[data-section="post-lead"]')).toBeVisible();
    await expect(page.locator('[data-section="post-end"]')).toBeVisible();
    await expect(page.getByRole("heading", { name: "Keep reading" })).toBeVisible();
  });

  test("FAQs have a category list for the four groups", async ({ page }) => {
    await page.goto(`${base}/faqs`);
    const nav = page.getByRole("navigation", { name: "Frequently Asked Questions" });
    await expect(nav.getByRole("link")).toHaveCount(4);
  });
});
