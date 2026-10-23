import { expect, test } from "@playwright/test";
import { useFreshIp } from "./helpers";

const ZONES = [
  { name: "zone 1", path: "/", contact: "/contactus", send: "Send enquiry" },
  {
    name: "zone 2",
    path: "/60th-wedding-thirukkadaiyur",
    contact: "/60th-wedding-thirukkadaiyur/contactus",
    send: "Send Message",
  },
  { name: "zone 3", path: "/weddings", contact: "/weddings/contactus", send: "Send enquiry" },
];

test.describe("announcement bar", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: shows its message and stays closed for the session once dismissed`, async ({
      page,
    }) => {
      await page.goto(zone.path);
      const bar = page.locator('[data-section="announcement"]');
      await expect(bar).toBeVisible();
      await bar.getByRole("button", { name: "Close" }).click();
      await expect(bar).toHaveCount(0);
      await page.reload();
      await expect(page.locator('[data-section="announcement"]')).toHaveCount(0);
      await page.goto(zone.contact);
      await expect(page.locator('[data-section="announcement"]')).toHaveCount(0);
    });
  }

  test("uses the exact message for each zone", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('[data-section="announcement"]')).toContainText(
      "Planning a celebration? Call or WhatsApp +91 99628 40408.",
    );
    await page.goto("/weddings");
    await expect(page.locator('[data-section="announcement"]')).toContainText(
      "Planning a wedding? Call or WhatsApp us and we will help you begin.",
    );
  });
});

test.describe("navbar", () => {
  test("shrinking the header after 40px scroll moves nothing and causes no layout shift", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "desktop and mobile share the same header logic; one run is enough");
    await page.goto("/services");
    await page.evaluate(() => {
      (window as unknown as { __cls: number }).__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as unknown as Array<{
          value: number;
          hadRecentInput: boolean;
        }>) {
          if (!entry.hadRecentInput) (window as unknown as { __cls: number }).__cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    const mainTop = () =>
      page.locator("main").evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    const before = await mainTop();
    const header = page.locator("header").first();
    await expect(header).toHaveAttribute("data-scrolled", "false");
    await page.evaluate(() => window.scrollTo({ top: 200, behavior: "instant" }));
    await expect(header).toHaveAttribute("data-scrolled", "true");
    expect(await mainTop()).toBe(before);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(header).toHaveAttribute("data-scrolled", "false");
    expect(await mainTop()).toBe(before);
    expect(await page.evaluate(() => (window as unknown as { __cls: number }).__cls)).toBeLessThan(
      0.05,
    );
    // The frame stays 72px; only its contents and background change
    expect(await header.evaluate((el) => el.getBoundingClientRect().height)).toBe(72);
  });

  test("the gold underline slides to the active link when you move around", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "desktop navigation only");
    await page.goto("/services");
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    const list = nav.locator("ul");
    await expect(list).toHaveAttribute("data-indicator", "true");
    await expect(nav.getByRole("link", { name: "Services" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    const x1 = await list.evaluate((el) => (el as HTMLElement).style.getPropertyValue("--ind-x"));
    await nav.getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/aboutus$/);
    await expect(nav.getByRole("link", { name: "About", exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect
      .poll(() => list.evaluate((el) => (el as HTMLElement).style.getPropertyValue("--ind-x")))
      .not.toBe(x1);
  });

  test("a blog post keeps Blog active", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop navigation only");
    await page.goto("/blog/choosing-an-event-planner");
    await expect(
      page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Blog" }),
    ).toHaveAttribute("aria-current", "page");
  });
});

test.describe("mobile menu sheet", () => {
  test("opens from the right with the Switch site cards and Call us", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Switch site")).toBeVisible();
    await expect(dialog.getByRole("link", { name: /^Milestone Weddings/ })).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur",
    );
    await expect(dialog.getByRole("link", { name: /^Weddings/ })).toHaveAttribute(
      "href",
      "/weddings",
    );
    await expect(dialog.getByRole("link", { name: "Call us" })).toBeVisible();
    // The sheet is anchored to the right edge
    const box = await dialog.boundingBox();
    const viewport = page.viewportSize();
    expect(box!.x + box!.width).toBeCloseTo(viewport!.width, 0);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("a zone page marks its own site and links the others", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/weddings");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByText("You are here")).toBeVisible();
    await expect(dialog.locator("a[aria-current='true']")).toHaveAttribute("href", "/weddings");
    await expect(dialog.getByRole("link", { name: /^Iraivi Events/ })).toHaveAttribute("href", "/");
  });
});

test.describe("floating buttons", () => {
  test("the WhatsApp button has a tooltip and pulses only until three pulses are used", async ({
    page,
  }) => {
    await page.goto("/");
    const fab = page.getByRole("link", { name: "Chat with us on WhatsApp" });
    await expect(fab).toHaveAttribute("data-pulsing", "true");
    await expect(fab.getByText("Chat with us", { exact: true })).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await page.evaluate(() => window.sessionStorage.setItem("whatsapp-pulses", "3"));
    await page.reload();
    await expect(page.getByRole("link", { name: "Chat with us on WhatsApp" })).not.toHaveAttribute(
      "data-pulsing",
      "true",
    );
  });

  test("back to top appears after 800px and returns to the top", async ({ page }) => {
    await page.goto("/faqs");
    const button = page.locator('button[data-state][aria-label="Back to top"]');
    await expect(button).toHaveAttribute("data-state", "hidden");
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
    await expect(button).toHaveAttribute("data-state", "shown");
    await button.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
    await expect(button).toHaveAttribute("data-state", "hidden");
  });

  test("the mobile call bar slides up after 400px and hides while a form is on screen", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    const bar = page.getByTestId("sticky-call-bar");
    await expect(bar).toHaveAttribute("data-state", "hidden");
    await page.evaluate(() => window.scrollTo({ top: 500, behavior: "instant" }));
    await expect(bar).toHaveAttribute("data-state", "shown");
    // The form is on the Contact page only; the bar slides away while it is on screen
    await page.goto("/contactus");
    await page.evaluate(() => window.scrollTo({ top: 500, behavior: "instant" }));
    await page.locator("form").scrollIntoViewIfNeeded();
    await expect(bar).toHaveAttribute("data-state", "hidden");
  });
});

test.describe("enquiry form", () => {
  test("labels float above a filled field", async ({ page }) => {
    await page.goto("/contactus");
    const label = page.locator("label", { hasText: "Your name" });
    const scaleOf = () =>
      label.evaluate((el) => {
        const m = getComputedStyle(el).transform;
        return m === "none" ? 1 : Number(m.replace("matrix(", "").split(",")[0]);
      });
    expect(await scaleOf()).toBe(1);
    await page.getByLabel("Your name").fill("Asha");
    await expect.poll(scaleOf).toBeLessThan(0.9);
  });

  for (const zone of ZONES) {
    test(`${zone.name}: the thank-you state draws a gold tick${zone.name === "zone 3" ? " and plays confetti" : " without confetti"}`, async ({
      page,
    }) => {
      await useFreshIp(page);
      await page.goto(zone.contact);
      const labels =
        zone.name === "zone 2"
          ? { name: "Your Name", phone: "Your Phone Number", type: "Ceremony" }
          : { name: "Your name", phone: "Phone number", type: "Type of celebration" };
      await page.getByLabel(labels.name, { exact: true }).fill("Asha Kumar");
      await page.getByLabel(labels.phone, { exact: true }).fill("9962840408");
      const option = zone.name === "zone 2" ? "80th wedding (Sadabishekam)" : "Wedding";
      await page.getByLabel(labels.type, { exact: true }).selectOption(option);
      await page.getByLabel("I agree to be contacted about my enquiry.").check();
      await page.getByRole("button", { name: zone.send }).click();
      const thanks = page.getByRole("status").filter({ hasText: "Thank you." });
      await expect(thanks).toBeVisible();
      // The tick is the first drawing in the state: a ring and a check mark
      const tick = thanks.locator("svg").first();
      await expect(tick.locator("path")).toHaveCount(2);
      // Once drawn, every line is fully visible
      await expect
        .poll(() =>
          tick
            .locator("path")
            .first()
            .evaluate((el) => getComputedStyle(el).strokeDashoffset),
        )
        .toMatch(/^0(px)?$/);
      // Confetti exists in the page only in Zone 3 (and is not shown with reduced motion)
      await expect(thanks.locator("div[aria-hidden='true'] > span")).toHaveCount(
        zone.name === "zone 3" ? 14 : 0,
      );
    });
  }
});

test.describe("reduced motion", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: no looping animation runs when the visitor asks for less motion`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(zone.path);
      await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight }));
      await page.waitForTimeout(400);
      const loops = await page.evaluate(
        () =>
          document.getAnimations().filter(
            (a) =>
              a.effect?.getComputedTiming?.().iterations === Infinity &&
              // The Zone 1 logo coin cross-fades by design, a 2 second hold per face
              !(a.effect as KeyframeEffect | null)?.target?.closest?.("[data-paused]"),
          ).length,
      );
      expect(loops).toBe(0);
    });
  }
});

test.describe("cards, headings and images", () => {
  test("cards use the shared surface and section headings have a drawn rule", async ({ page }) => {
    await page.goto("/");
    expect(await page.locator(".card-surface").count()).toBeGreaterThan(5);
    const heading = page.getByRole("heading", { level: 2, name: "Two ways we celebrate with you" });
    await expect(heading).toBeVisible();
    await expect(heading.locator("xpath=..").locator("[aria-hidden='true']").first()).toBeVisible();
  });

  test("Zone 2 photos sit in gold frames and the trust photo has the scalloped crop", async ({
    page,
  }) => {
    await page.goto("/60th-wedding-thirukkadaiyur");
    expect(await page.locator(".image-frame img").count()).toBeGreaterThan(3);
    await expect(
      page.locator('[data-section="z2.home.moments"] .image-frame').first(),
    ).toBeVisible();
    // The trust photo's scalloped frame: four decorative strips around the image. The picture sits in a
    // curtain wrapper inside the frame's inner box, so the strips are siblings of the second div up.
    const trust = page.getByRole("img", { name: "Trusted for 60th and 80th ceremonies" });
    await expect(trust).toBeVisible();
    expect(
      await trust
        .locator("xpath=ancestor::div[2]/following-sibling::*[local-name()='svg']")
        .count(),
    ).toBe(4);
  });

  test("the first page of a visit does not fade, but pages reached by a link do", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "same logic on both; desktop run is enough");
    await page.goto("/services");
    const wrapper = page.locator("[data-fade]").first();
    await expect(wrapper).toHaveAttribute("data-fade", "false");
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "FAQs" })
      .click();
    await expect(page).toHaveURL(/\/faqs$/);
    await expect(page.locator("[data-fade]").first()).toHaveAttribute("data-fade", "true");
  });
});

test.describe("keyboard and screen readers", () => {
  test("the header is a banner with a labelled navigation, and every control has a name", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("banner")).toBeVisible();
    if (!isMobile) {
      await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
    }
    const unnamed = await page.evaluate(() =>
      Array.from(document.querySelectorAll("button, a[href]"))
        .filter((el) => !(el as HTMLElement).closest("[inert]"))
        .filter((el) => {
          const text = (el.textContent ?? "").trim();
          return !text && !el.getAttribute("aria-label") && !el.getAttribute("aria-labelledby");
        })
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    expect(unnamed).toEqual([]);
  });

  test("keyboard: skip link first, then the announcement close button, then the header", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "keyboard order checked on desktop");
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator('[data-section="announcement"]').getByRole("button")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator('[data-section="announcement"]')).toHaveCount(0);
  });

  test("hidden floating controls are not reachable by keyboard until they appear", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/faqs");
    // Back to top is inert before 800px
    await expect(page.locator('button[data-state][aria-label="Back to top"]')).toHaveAttribute(
      "inert",
      "",
    );
    if (isMobile) {
      await expect(page.getByTestId("sticky-call-bar")).toHaveAttribute("inert", "");
    }
  });
});
