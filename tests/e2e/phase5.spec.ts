import { expect, test, type Page } from "@playwright/test";
import { readMails, useFreshIp } from "./helpers";

const ZONES = [
  { name: "zone 1", base: "", contact: "/contactus", home: "/" },
  {
    name: "zone 2",
    base: "/60th-wedding-thirukkadaiyur",
    contact: "/60th-wedding-thirukkadaiyur/contactus",
    home: "/60th-wedding-thirukkadaiyur",
  },
  {
    name: "zone 3",
    base: "/weddings",
    contact: "/weddings/contactus",
    home: "/weddings",
  },
];
const INNER = ["/services", "/ourworks", "/aboutus", "/contactus", "/blog", "/faqs"];

const PAGES = ZONES.flatMap((zone) => [zone.home, ...INNER.map((path) => `${zone.base}${path}`)]);

/** Wide enough to see every page and short enough to be quick */
async function overflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

test.describe("smoke: every page loads cleanly", () => {
  for (const path of PAGES) {
    test(`${path}: 200, a title, one h1, a main landmark and no console errors`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        // A missing favicon or a blocked third-party request is not the page's fault
        if (
          message.type() === "error" &&
          !/favicon|Failed to load resource/i.test(message.text())
        ) {
          errors.push(message.text());
        }
      });
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      expect(await page.title()).not.toBe("");
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("main")).toHaveCount(1);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("smoke: navigation and the enquiry form in every zone", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: the header links reach every page`, async ({ page, isMobile }) => {
      test.skip(isMobile, "the mobile menu has its own tests; desktop covers the links");
      await page.goto(zone.home);
      const nav = page.getByRole("navigation", { name: /main/i }).first();
      const hrefs = await nav
        .getByRole("link")
        .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
      expect(hrefs.filter(Boolean).length).toBeGreaterThanOrEqual(6);
      for (const href of hrefs) {
        if (!href || href.startsWith("http")) continue;
        const response = await page.goto(href);
        expect(response?.status(), href).toBe(200);
      }
    });

    test(`${zone.name}: an empty enquiry shows errors and a valid one is sent`, async ({
      page,
    }) => {
      await useFreshIp(page);
      const marker = `Phase5${zone.name.replace(" ", "")}${Date.now()}`;
      await page.goto(zone.contact);
      await page.locator("form button[type='submit']").click();
      await expect(page.getByText("Please enter your name.")).toBeVisible();

      await page.locator("input[name='name']").fill(marker);
      await page.locator("input[name='phone']").fill("+91 99628 40408");
      await page.locator("select[name='eventType']").selectOption({ index: 1 });
      await page.locator("input[name='consent']").check();
      await page.locator("form button[type='submit']").click();
      await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
      await expect.poll(() => readMails().some((mail) => mail.text.includes(marker))).toBe(true);
    });
  }
});

test.describe("quality: one consistent structure across the three zones", () => {
  for (const path of PAGES) {
    test(`${path}: unique ids, no skipped heading levels, every image and button named`, async ({
      page,
    }) => {
      await page.goto(path);
      const report = await page.evaluate(() => {
        const ids = [...document.querySelectorAll("[id]")].map((el) => el.id);
        const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
        const levels = [...document.querySelectorAll("main h1, main h2, main h3, main h4")].map(
          (h) => Number(h.tagName.slice(1)),
        );
        const skipped = levels.filter(
          (level, index) => index > 0 && level - (levels[index - 1] ?? 0) > 1,
        );
        const unnamedImages = [...document.querySelectorAll("main img")].filter(
          (img) => !img.hasAttribute("alt"),
        ).length;
        const unnamedButtons = [...document.querySelectorAll("main button, main a")].filter(
          (el) =>
            !(el.textContent ?? "").trim() &&
            !el.getAttribute("aria-label") &&
            !el.getAttribute("aria-labelledby") &&
            !el.querySelector("img[alt]:not([alt=''])"),
        ).length;
        return { duplicates, skipped, unnamedImages, unnamedButtons };
      });
      expect(report).toEqual({ duplicates: [], skipped: [], unnamedImages: 0, unnamedButtons: 0 });
    });
  }
});

test.describe("quality: reflow, zoom and print", () => {
  test("at 320px wide (the narrowest a phone gets) no page scrolls sideways", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const path of PAGES) {
      await page.goto(path);
      expect(await overflow(page), path).toBeLessThanOrEqual(0);
    }
  });

  test("at 200% zoom (a 640px wide window) no page scrolls sideways", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "the zoom case is a desktop window");
    await page.setViewportSize({ width: 640, height: 450 });
    for (const path of PAGES) {
      await page.goto(path);
      expect(await overflow(page), path).toBeLessThanOrEqual(0);
    }
  });

  test("the first Tab stop is the skip link and it is visible", async ({ page }) => {
    for (const home of ZONES.map((zone) => zone.home)) {
      await page.goto(home);
      await page.keyboard.press("Tab");
      const skip = page.getByRole("link", { name: /skip to/i });
      await expect(skip).toBeFocused();
      await expect(skip).toBeVisible();
    }
  });

  test("printing leaves out the header and floating buttons and shows everything else", async ({
    page,
  }) => {
    for (const path of [
      ZONES[0]!.home,
      ZONES[1]!.home,
      ZONES[2]!.home,
      "/60th-wedding-thirukkadaiyur/ourworks",
    ]) {
      await page.goto(path);
      await page.emulateMedia({ media: "print" });
      const hidden = await page.evaluate(() =>
        [...document.querySelectorAll('[data-print="hide"]')].every(
          (el) => getComputedStyle(el).display === "none",
        ),
      );
      expect(hidden, path).toBe(true);
      const state = await page.evaluate(() => ({
        faded: [...document.querySelectorAll('main [data-state="hidden"]')].filter(
          (el) => getComputedStyle(el).opacity !== "1",
        ).length,
        deferred: [...document.querySelectorAll("main [data-section]")].filter(
          (el) => getComputedStyle(el).contentVisibility === "auto",
        ).length,
        animating: document.getAnimations().filter((a) => a.playState === "running").length,
      }));
      expect(state, path).toEqual({ faded: 0, deferred: 0, animating: 0 });
    }
  });
});
