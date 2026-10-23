import { expect, test, type Page } from "@playwright/test";
import { readMails, useFreshIp } from "./helpers";

const ZONES = [
  {
    name: "zone 1",
    base: "",
    home: "/",
    contact: "/contactus",
    sharedId: "z1.shared.cta",
    heading: "Got a question? Let's talk about your celebration.",
    hasBack: false,
  },
  {
    name: "zone 2",
    base: "/60th-wedding-thirukkadaiyur",
    home: "/60th-wedding-thirukkadaiyur",
    contact: "/60th-wedding-thirukkadaiyur/contactus",
    sharedId: "z2.shared.cta",
    heading: "Planning your parents' ceremony? Ask us anything.",
    hasBack: true,
  },
  {
    name: "zone 3",
    base: "/weddings",
    home: "/weddings",
    contact: "/weddings/contactus",
    sharedId: "z3.shared.cta",
    heading: "Dreaming of your wedding day? Ask us anything.",
    hasBack: true,
  },
] as const;

const INNER = ["/services", "/ourworks", "/aboutus", "/blog", "/faqs"];
const EXTRA: Record<string, string[]> = {
  "zone 1": ["/ourworks/sample-60th-wedding-ceremony", "/blog/choosing-an-event-planner"],
  "zone 2": [],
  "zone 3": ["/ourworks/sample-family-wedding"],
};

function nonContactPages(zone: (typeof ZONES)[number]): string[] {
  return [
    zone.home,
    ...INNER.map((path) => `${zone.base}${path}`),
    ...EXTRA[zone.name]!.map((path) => `${zone.base}${path}`),
  ];
}

async function headerBox(page: Page) {
  return page.locator("header").first().boundingBox();
}

test.describe("the enquiry form lives only on the Contact pages", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: no form on any other page, a form with id "enquiry" on Contact`, async ({
      page,
    }) => {
      for (const path of nonContactPages(zone)) {
        const response = await page.goto(path);
        expect(response?.status(), path).toBe(200);
        await expect(page.locator("form"), path).toHaveCount(0);
        await expect(page.locator("#enquiry"), path).toHaveCount(0);
      }
      await page.goto(zone.contact);
      await expect(page.locator("form")).toHaveCount(1);
      await expect(page.locator("section#enquiry form")).toHaveCount(1);
    });

    test(`${zone.name}: the #enquiry anchor lands below the sticky header`, async ({ page }) => {
      await page.goto(`${zone.contact}#enquiry`);
      const target = page.locator("#enquiry");
      await expect(target).toBeInViewport();
      await expect
        .poll(async () => {
          const box = await target.boundingBox();
          const header = await headerBox(page);
          return box && header ? box.y - (header.y + header.height) : -1;
        })
        .toBeGreaterThanOrEqual(0);
    });
  }
});

test.describe("the shared CTA above the footer", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: shown above the footer on every page except Contact, linking to Contact`, async ({
      page,
    }) => {
      for (const path of nonContactPages(zone)) {
        await page.goto(path);
        const banner = page.locator(`[data-section="${zone.sharedId}"]`);
        await expect(banner, path).toHaveCount(1);
        await expect(banner.getByRole("heading", { level: 2 }), path).toHaveText(zone.heading);
        const button = banner.getByRole("link", { name: "Book a Free Enquiry Call" });
        await expect(button, path).toHaveAttribute("href", `${zone.contact}#enquiry`);
        await expect(button, path).toHaveAttribute("data-cta", "book-call");
        // Directly above the footer: after the main landmark, before the footer
        const order = await page.evaluate((id) => {
          const cta = document.querySelector(`[data-section="${id}"]`)!;
          const main = document.querySelector("main")!;
          const footer = document.querySelector("footer")!;
          const follows = (a: Element, b: Element) =>
            Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
          return {
            afterMain: follows(main, cta),
            beforeFooter: follows(cta, footer),
            gap: Math.round(
              footer.getBoundingClientRect().top - cta.getBoundingClientRect().bottom,
            ),
          };
        }, zone.sharedId);
        expect(order.afterMain, path).toBe(true);
        expect(order.beforeFooter, path).toBe(true);
        expect(order.gap, path).toBeLessThanOrEqual(100);
      }
    });

    test(`${zone.name}: the CTA is not on the Contact page`, async ({ page }) => {
      await page.goto(zone.contact);
      await expect(page.locator(`[data-section="${zone.sharedId}"]`)).toHaveCount(0);
      // ...and stays away after moving there from another page without a reload
      await page.goto(zone.home);
      await page.getByRole("link", { name: "Book a Free Enquiry Call" }).click();
      await expect(page).toHaveURL(new RegExp(`${zone.contact}#enquiry$`));
      await expect(page.locator(`[data-section="${zone.sharedId}"]`)).toHaveCount(0);
    });
  }

  test("the 404 page has no CTA banner", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.locator('[data-section$=".shared.cta"]')).toHaveCount(0);
  });

  test("hover and keyboard focus brighten the box; the button fills with gold", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "hover is a desktop behaviour");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const box = page.locator('[data-section="z1.shared.cta"] > div');
    await box.scrollIntoViewIfNeeded();
    const rest = await box.evaluate((el) => getComputedStyle(el).boxShadow);
    await box.hover();
    await expect.poll(() => box.evaluate((el) => getComputedStyle(el).boxShadow)).not.toBe(rest);
    const sweep = box.locator("span").first();
    await expect
      .poll(() => sweep.evaluate((el) => getComputedStyle(el).animationName))
      .not.toBe("none");
  });
});

test.describe("navbar", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: Home, About, Services, Projects, Gallery, Blog, FAQs, then the buttons`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "desktop navbar");
      await page.goto(zone.home);
      const header = page.getByRole("banner");
      const nav = header.getByRole("navigation", { name: "Main navigation" });
      const links = nav.getByRole("link");
      await expect(links).toHaveText([
        "Home",
        "About",
        "Services",
        "Projects",
        "Gallery",
        "Blog",
        "FAQs",
      ]);
      const hrefs = await links.evaluateAll((els) => els.map((el) => el.getAttribute("href")));
      expect(hrefs).toEqual([
        zone.home,
        `${zone.base}/aboutus`,
        `${zone.base}/services`,
        `${zone.base}/ourworks`,
        `${zone.base}/gallery`,
        `${zone.base}/blog`,
        `${zone.base}/faqs`,
      ]);
      await expect(header.getByRole("link", { name: "Contact" })).toHaveCount(0);
      await expect(header.getByRole("link", { name: "WhatsApp" })).toHaveCount(0);

      const call = header.getByRole("link", { name: "Call us" });
      const enquiry = header.getByRole("link", { name: "Send an Enquiry" });
      await expect(call).toHaveAttribute("href", "tel:+919962840408");
      await expect(enquiry).toHaveAttribute("href", `${zone.contact}#enquiry`);
      await expect(enquiry).toHaveAttribute("data-cta", "send-enquiry");

      const back = header.getByRole("link", { name: "Back to Iraivi Events" });
      if (zone.hasBack) {
        await expect(back).toHaveAttribute("href", "/");
        const [backBox, callBox, enquiryBox] = await Promise.all([
          back.boundingBox(),
          call.boundingBox(),
          enquiry.boundingBox(),
        ]);
        expect(backBox!.x).toBeLessThan(callBox!.x);
        expect(callBox!.x).toBeLessThan(enquiryBox!.x);
        // Golden: the gradient is built from the gold tokens
        const image = await back.evaluate((el) => getComputedStyle(el).backgroundImage);
        expect(image).toContain("linear-gradient");
        expect(image).toContain("rgb(232, 198, 106)");
        expect(image).toContain("rgb(201, 150, 43)");
        expect(image).toContain("rgb(168, 118, 26)");
      } else {
        await expect(back).toHaveCount(0);
      }
    });

    test(`${zone.name}: Send an Enquiry opens the Contact form`, async ({ page, isMobile }) => {
      await page.goto(zone.home);
      if (isMobile) {
        await page.getByRole("button", { name: "Open menu" }).click();
        await page.getByRole("dialog").getByRole("link", { name: "Send an Enquiry" }).click();
      } else {
        await page.getByRole("banner").getByRole("link", { name: "Send an Enquiry" }).click();
      }
      await expect(page).toHaveURL(new RegExp(`${zone.contact}#enquiry$`));
      await expect(page.locator("#enquiry form")).toBeVisible();
    });

    test(`${zone.name}: the navbar fits on one line at 1100, 1200 and 1440px`, async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "desktop widths");
      for (const width of [1100, 1200, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(zone.home);
        const header = page.getByRole("banner");
        const compact = zone.hasBack ? width < 1200 : width < 1100;
        if (compact) {
          await expect(header.getByRole("button", { name: "Open menu" })).toBeVisible();
          await expect(header.getByRole("navigation", { name: "Main navigation" })).toBeHidden();
        } else {
          await expect(header.getByRole("button", { name: "Open menu" })).toBeHidden();
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          );
          expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
          // Nothing wraps: every button and link in the bar is a single line
          const tall = await header
            .locator("a")
            .evaluateAll(
              (els) =>
                els.filter(
                  (el) => el.getClientRects().length > 0 && el.getBoundingClientRect().height > 60,
                ).length,
            );
          expect(tall, `${width}px`).toBe(0);
          // The right edge of the last button stays inside the bar
          const last = header.getByRole("link", { name: "Send an Enquiry" });
          const box = await last.boundingBox();
          expect(box!.x + box!.width, `${width}px`).toBeLessThanOrEqual(width);
        }
      }
    });

    test(`${zone.name}: mobile menu lists the links, Send an Enquiry, Call us${zone.hasBack ? " and the golden Back button" : ""}`, async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, "mobile menu");
      await page.goto(zone.home);
      await page.getByRole("button", { name: "Open menu" }).click();
      const dialog = page.getByRole("dialog");
      const menu = dialog.getByRole("navigation");
      await expect(menu.getByRole("link")).toHaveText([
        "Home",
        "About",
        "Services",
        "Projects",
        "Gallery",
        "Blog",
        "FAQs",
      ]);
      const names = await dialog.getByRole("link").allTextContents();
      const tail = names.map((n) => n.trim());
      if (zone.hasBack) expect(tail[0]).toBe("Iraivi Events");
      const iSend = tail.indexOf("Send an Enquiry");
      const iCall = tail.indexOf("Call us");
      expect(iSend).toBeGreaterThan(6);
      expect(iCall).toBe(iSend + 1);
      if (zone.hasBack) {
        expect(tail[tail.length - 1]).toContain("Back to Iraivi Events");
        const back = dialog.getByRole("link", { name: "Back to Iraivi Events" });
        await expect(back).toHaveAttribute("href", "/");
        const [backBox, dialogBox] = await Promise.all([back.boundingBox(), dialog.boundingBox()]);
        expect(backBox!.width).toBeGreaterThan(dialogBox!.width - 70);
      } else {
        expect(tail).not.toContain("Back to Iraivi Events");
      }
      await expect(dialog.getByRole("link", { name: "Send an Enquiry" })).toHaveAttribute(
        "href",
        `${zone.contact}#enquiry`,
      );
    });
  }
});

test.describe("heroes have no buttons", () => {
  for (const zone of ZONES) {
    test(`${zone.name}: no buttons or links in the hero, and it stays steady`, async ({ page }) => {
      await page.goto(zone.home);
      const hero = page.locator(`[data-section$=".home.hero"]`);
      await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(hero.getByRole("link")).toHaveCount(0);
      await expect(hero.getByRole("button")).toHaveCount(0);
      const before = await hero.boundingBox();
      await page.waitForTimeout(600);
      const after = await hero.boundingBox();
      expect(after!.height).toBe(before!.height);
    });
  }
});

test.describe("Contact form prefill from the address", () => {
  test("zone 2: ceremony, guests, kaalam and service fill the form; bad values are ignored", async ({
    page,
  }) => {
    await page.goto(
      "/60th-wedding-thirukkadaiyur/contactus?ceremony=60th&guests=g50&kaalam=oru&service=premium#enquiry",
    );
    await expect(page.getByLabel("Ceremony", { exact: true })).toHaveValue(
      "60th wedding (Shashtiapthapoorthi)",
    );
    await expect(page.getByLabel("Number of guests")).toHaveValue("Up to 50");
    await expect(page.getByLabel("Your Message")).toHaveValue(
      "I would like to ask about this arrangement: 50 Guests · Oru Kaalam · Premium",
    );

    await page.goto(
      "/60th-wedding-thirukkadaiyur/contactus?ceremony=<img>&guests=g999&kaalam=x&service=y#enquiry",
    );
    await expect(page.getByLabel("Ceremony", { exact: true })).toHaveValue("");
    await expect(page.getByLabel("Number of guests")).toHaveValue("");
    await expect(page.getByLabel("Your Message")).toHaveValue("");
  });

  test("zone 3: the stage fills the event type", async ({ page }) => {
    await page.goto("/weddings/contactus?event=wedding#enquiry");
    await expect(page.getByLabel("Type of celebration")).toHaveValue("Wedding");
    await page.goto("/weddings/contactus?event=nonsense#enquiry");
    await expect(page.getByLabel("Type of celebration")).toHaveValue("");
  });

  test("the form still sends with the same source after a prefill", async ({ page }) => {
    await useFreshIp(page);
    const marker = `Prefill${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.goto("/60th-wedding-thirukkadaiyur/contactus?ceremony=80th&guests=g100#enquiry");
    await expect(page.getByLabel("Ceremony", { exact: true })).toHaveValue(
      "80th wedding (Sadabishekam)",
    );
    await page.getByLabel("Your Name").fill(marker);
    await page.getByLabel("Your Phone Number").fill("9962840408");
    await page.getByLabel("I agree to be contacted about my enquiry.").check();
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
    await expect.poll(() => readMails().some((m) => m.text.includes(marker))).toBe(true);
    const mail = readMails().find((m) => m.text.includes(marker));
    expect(mail?.text).toContain("Source: milestone-contact");
    expect(mail?.text).toContain("Guests: 50 to 100");
  });
});
