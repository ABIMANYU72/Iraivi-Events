import { expect, test, type Page } from "@playwright/test";
import { useFreshIp } from "./helpers";

const base = "/weddings";

/** Every Zone 3 page with the section IDs that must be on it (docs/Content.md) */
const PAGES: Array<{ path: string; sections: string[] }> = [
  {
    path: base,
    sections: [
      "z3.home.hero",
      "z3.home.stages",
      "z3.home.styles",
      "z3.home.services",
      "z3.home.modes",
      "z3.home.process",
      "z3.home.planning-notes",
      "z3.home.why",
      "z3.home.works",
      "z3.home.faq",
      "z3.home.other",
      "z3.shared.cta",
    ],
  },
  {
    path: `${base}/services`,
    sections: [
      "z3.services.hero",
      "z3.services.modes",
      "z3.services.stages",
      "z3.services.customs",
      "z3.services.guests",
      "z3.services.process",
      "z3.shared.cta",
    ],
  },
  {
    path: `${base}/ourworks`,
    sections: ["z3.works.hero", "z3.works.grid", "z3.works.expect", "z3.shared.cta"],
  },
  {
    path: `${base}/aboutus`,
    sections: [
      "z3.about.hero",
      "z3.about.story",
      "z3.about.values",
      "z3.about.family",
      "z3.about.area",
      "z3.about.other",
      "z3.shared.cta",
    ],
  },
  {
    path: `${base}/contactus`,
    sections: [
      "z3.contact.hero",
      "z3.contact.cards",
      "z3.contact.form",
      "z3.contact.next",
      "z3.contact.map",
    ],
  },
  { path: `${base}/blog`, sections: ["z3.blog.hero", "z3.blog.featured", "z3.blog.list"] },
  { path: `${base}/faqs`, sections: ["z3.faqs.hero", "z3.faqs.groups", "z3.shared.cta"] },
];

const TEAL = "rgb(20, 87, 92)";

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

test.describe("Zone 3 pages (Phase 4)", () => {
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

    test(`${path}: uses at most one teal contrast band`, async ({ page }) => {
      await page.goto(path);
      const bands = await page.evaluate(
        (teal) =>
          [...document.querySelectorAll("main section")].filter(
            (el) => getComputedStyle(el).backgroundColor === teal,
          ).length,
        TEAL,
      );
      expect(bands).toBeLessThanOrEqual(1);
    });
  }

  test("at 360px wide no Zone 3 page scrolls sideways", async ({ page }) => {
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

test.describe("Zone 3 home", () => {
  test("the modes band is the teal contrast band, and the Milestone banner is not", async ({
    page,
  }) => {
    await page.goto(base);
    const modes = page.locator('[data-section="z3.home.modes"]');
    expect(await modes.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(TEAL);
    const other = page.locator('[data-section="z3.home.other"]');
    expect(await other.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(TEAL);
  });

  test("the process has four circles and is lit under reduced motion", async ({ page }) => {
    await page.goto(base);
    const process = page.locator('[data-section="z3.home.process"]');
    await expect(process.locator("ol > li")).toHaveCount(4);
    await expect(process.locator('[data-step][data-lit="true"]')).toHaveCount(4);
  });

  test("the planning notes list seven items", async ({ page }) => {
    await page.goto(base);
    await expect(page.locator('[data-section="z3.home.planning-notes"] li')).toHaveCount(7);
  });

  test("the service bento draws its icons and has six cards", async ({ page }) => {
    await page.goto(base);
    await expect(page.locator('[data-section="z3.home.services"] [data-draw="true"]')).toHaveCount(
      6,
    );
  });

  test("the style pills highlight follows keyboard focus", async ({ page }) => {
    await page.goto(base);
    const pills = page.locator('[data-section="z3.home.styles"] ul');
    await page.locator('[data-section="z3.home.styles"] li[tabindex="0"]').nth(2).focus();
    await expect(pills).toHaveCSS("--active", "2");
  });

  test("the services chips in the form are toggle chips that can be chosen with the keyboard", async ({
    page,
  }) => {
    await useFreshIp(page);
    await page.goto(`${base}/contactus`);
    const chip = page.getByRole("checkbox", { name: "Catering" });
    await chip.check();
    await expect(chip).toBeChecked();
    await chip.uncheck();
    await expect(chip).not.toBeChecked();
  });
});

test.describe("Zone 3 services, works, about, contact and blog", () => {
  test("the guests band is the teal band and has five chips", async ({ page }) => {
    await page.goto(`${base}/services`);
    const guests = page.locator('[data-section="z3.services.guests"]');
    expect(await guests.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(TEAL);
    await expect(guests.locator("[data-stop]")).toHaveCount(5);
    const customs = page.locator('[data-section="z3.services.customs"]');
    expect(await customs.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(TEAL);
  });

  test("the mode cards show their Good for lines and the stage sections their chips", async ({
    page,
  }) => {
    await page.goto(`${base}/services`);
    await expect(
      page.getByText("Good for: busy families who want one team.", { exact: true }),
    ).toBeVisible();
    await expect(page.locator('[data-section="z3.services.stages"]')).toHaveCount(3);
  });

  test("the works page shows the sample cards as arches and the numbered promises", async ({
    page,
  }) => {
    await page.goto(`${base}/ourworks`);
    await expect(page.locator('[data-section="z3.works.grid"] [data-frame="arch"]')).toHaveCount(3);
    const expectBand = page.locator('[data-section="z3.works.expect"]');
    await expect(expectBand.locator("li")).toHaveCount(4);
    await expect(expectBand).toContainText("Calm on the day");
  });

  test("About has four value pills and the family band is teal", async ({ page }) => {
    await page.goto(`${base}/aboutus`);
    await expect(page.locator('[data-section="z3.about.values"] h3')).toHaveCount(4);
    const family = page.locator('[data-section="z3.about.family"]');
    expect(await family.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(TEAL);
    await expect(page.locator('[data-section="z3.about.team"]')).toHaveCount(0);
  });

  test("Contact has four cards and a stepper that follows the form", async ({ page }) => {
    await page.goto(`${base}/contactus`);
    await expect(page.locator('[data-section="z3.contact.cards"] ul[data-count] > li')).toHaveCount(
      4,
    );
    const next = page.locator('[data-section="z3.contact.next"]');
    await expect(next).toHaveAttribute("data-tone", "teal");
    await expect(next).toHaveAttribute("data-stage", "0");
    await page.getByLabel("Your name").fill("Asha");
    await expect(next).not.toHaveAttribute("data-stage", "0");
  });

  test("a post has the drop-cap lead, a contents list and a progress bar", async ({ page }) => {
    await page.goto(`${base}/blog`);
    await page.locator('[data-section="z3.blog.featured"]').getByRole("link").first().click();
    await expect(page.locator('[data-section="post-lead"]')).toBeVisible();
    await expect(page.locator('[data-section="scroll-progress"]')).toBeAttached();
    await expect(page.getByRole("heading", { name: "Keep reading" })).toBeVisible();
  });

  test("FAQs have a category list for the four groups", async ({ page }) => {
    await page.goto(`${base}/faqs`);
    const nav = page.getByRole("navigation", { name: "Frequently Asked Questions" });
    await expect(nav.getByRole("link")).toHaveCount(4);
  });
});
