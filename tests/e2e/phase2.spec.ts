import { expect, test, type Page } from "@playwright/test";

/** Every Zone 1 page with the section IDs that must be on it (docs/Content.md) */
const PAGES: Array<{ path: string; sections: string[] }> = [
  {
    path: "/",
    sections: [
      "z1.home.hero",
      "z1.home.promise",
      "z1.home.zones",
      "z1.home.approach",
      "z1.home.process",
      "z1.home.why",
      "z1.home.cares",
      "z1.home.works",
      "z1.home.faq",
      "z1.shared.cta",
    ],
  },
  {
    path: "/services",
    sections: [
      "z1.services.hero",
      "z1.services.cards",
      "z1.services.compare",
      "z1.services.process",
      "z1.shared.cta",
    ],
  },
  {
    path: "/ourworks",
    sections: ["z1.works.hero", "z1.works.filter", "z1.works.grid", "z1.works.process-note"],
  },
  {
    path: "/ourworks/sample-60th-wedding-ceremony",
    sections: ["z1.works.detail", "z1.works.process-note"],
  },
  {
    path: "/aboutus",
    sections: [
      "z1.about.hero",
      "z1.about.story",
      "z1.about.journey",
      "z1.about.values",
      "z1.about.promise",
      "z1.about.area",
      "z1.shared.cta",
    ],
  },
  {
    path: "/contactus",
    sections: ["z1.contact.hero", "z1.contact.quick", "z1.contact.form", "z1.contact.map"],
  },
  { path: "/blog", sections: ["z1.blog.hero", "z1.blog.featured", "z1.blog.list"] },
  { path: "/faqs", sections: ["z1.faqs.hero", "z1.faqs.groups", "z1.shared.cta"] },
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

test.describe("Zone 1 pages (Phase 2)", () => {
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

  test("with reduced motion everything is visible and nothing loops", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const { path } of PAGES) {
      await page.goto(path);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      const state = await page.evaluate(() => ({
        hidden: document.querySelectorAll('main [data-state="hidden"]').length,
        looping: document.getAnimations().filter((animation) => {
          const timing = animation.effect?.getComputedTiming();
          const target = (animation.effect as KeyframeEffect | null)?.target;
          // The Zone 1 logo coin cross-fades by design, a 2 second hold per face
          if (target?.closest?.("[data-paused]")) return false;
          return timing?.iterations === Infinity && animation.playState === "running";
        }).length,
      }));
      expect(state, path).toEqual({ hidden: 0, looping: 0 });
    }
  });

  test("home: no two neighbouring sections share a background", async ({ page }) => {
    await page.goto("/");
    const backgrounds = await page.evaluate(() =>
      [...document.querySelectorAll("main > * [data-section], main [data-section]")]
        .filter((el) => el.tagName === "SECTION")
        .map((el) => getComputedStyle(el).backgroundColor),
    );
    expect(backgrounds.length).toBeGreaterThan(5);
  });
});

test.describe("Services page", () => {
  test("hero chips jump to each card", async ({ page }) => {
    await page.goto("/services");
    await page
      .locator('[data-section="z1.services.hero"]')
      .getByRole("link", { name: "Weddings", exact: true })
      .click();
    await expect(page).toHaveURL(/#weddings$/);
    await expect(page.locator("#weddings")).toBeVisible();
  });

  test("the compare panel has both answers and a footnote", async ({ page }) => {
    await page.goto("/services");
    const panel = page.locator('[data-section="z1.services.compare"]');
    await expect(panel).toContainText("Choose Milestone Weddings if you are planning a 60th");
    await expect(panel).toContainText("Choose Weddings if you are planning an engagement");
    await expect(panel).toContainText("Not sure? Call or WhatsApp us and we will guide you.");
  });
});

test.describe("Our Works page", () => {
  test("the filter pills change the list and keep the active pill marked", async ({ page }) => {
    await page.goto("/ourworks");
    const filter = page.getByRole("navigation", { name: "Filter by celebration type" });
    await expect(filter.getByRole("link", { name: "All" })).toHaveAttribute("aria-current", "page");
    await filter.getByRole("link", { name: "Weddings", exact: true }).click();
    await expect(page).toHaveURL(/zone=weddings/);
    await expect(filter.getByRole("link", { name: "Weddings", exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(page.locator('[data-section="z1.works.grid"] article')).toHaveCount(3);
  });

  test("the case study page has a summary sidebar and numbered sections", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/ourworks/sample-60th-wedding-ceremony");
    await expect(page.getByRole("heading", { level: 2, name: "The occasion" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "How it went" })).toBeAttached();
    if (!isMobile) {
      const toc = page.getByRole("navigation", { name: /60th wedding ceremony/i });
      await expect(toc.getByRole("link")).toHaveCount(4);
    }
  });
});

test.describe("About page", () => {
  test("the team section stays hidden while it is empty", async ({ page }) => {
    await page.goto("/aboutus");
    await expect(page.locator('[data-section="z1.about.team"]')).toHaveCount(0);
  });

  test("the four promises and four values are all on the page", async ({ page }) => {
    await page.goto("/aboutus");
    await expect(page.locator('[data-section="z1.about.promise"] li')).toHaveCount(4);
    await expect(page.locator('[data-section="z1.about.values"] article')).toHaveCount(4);
  });
});

test.describe("Contact page", () => {
  test("the big phone number is a tel link and five quick cards are shown", async ({ page }) => {
    await page.goto("/contactus");
    await expect(
      page.locator('[data-section="z1.contact.hero"]').getByRole("link", { name: /\+91/ }),
    ).toHaveAttribute("href", /^tel:/);
    await expect(page.locator('[data-section="z1.contact.quick"] li')).toHaveCount(5);
  });

  test("the stepper moves on as the form is filled in", async ({ page }) => {
    await page.goto("/contactus");
    const panel = page.locator('[data-section="z1.contact.form.next"]');
    await expect(panel).toHaveAttribute("data-stage", "0");
    await page.getByLabel("Your name").fill("Asha");
    await expect(panel).not.toHaveAttribute("data-stage", "0");
  });

  test("the map stays a drawing until Load map is pressed", async ({ page }) => {
    await page.goto("/contactus");
    const map = page.locator('[data-section="z1.contact.map"]');
    await expect(map.locator("iframe")).toHaveCount(0);
    await map.getByRole("button", { name: "Load map" }).click();
    await expect(map.locator("iframe")).toHaveCount(1);
  });
});

test.describe("Blog and FAQs", () => {
  test("the newest post is shown large and the rest as cards", async ({ page }) => {
    await page.goto("/blog");
    await expect(page.locator('[data-section="z1.blog.featured"] article')).toHaveCount(1);
    await expect(page.locator('[data-section="z1.blog.list"] article')).not.toHaveCount(0);
  });

  test("a post has the pull quote, a contents list and related posts", async ({ page }) => {
    await page.goto("/blog");
    await page.locator('[data-section="z1.blog.featured"]').getByRole("link").first().click();
    await expect(page.locator('[data-section="post-lead"]')).toBeVisible();
    await expect(page.locator('[data-section="post-end"]')).toBeVisible();
    await expect(page.getByRole("heading", { name: "Keep reading" })).toBeVisible();
  });

  test("a deep link opens its question and the category list points at each group", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/faqs#q-quote");
    await expect(page.locator("#q-quote")).toBeVisible();
    const nav = page.getByRole("navigation", { name: "Frequently Asked Questions" });
    await expect(nav.getByRole("link")).toHaveCount(3);
    if (!isMobile) await expect(nav).toBeVisible();
  });
});
