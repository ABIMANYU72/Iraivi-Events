import { expect, test } from "@playwright/test";
import { readMails, useFreshIp } from "./helpers";

test.describe("zone 3 home", () => {
  test("has one H1 and the sections in the specified order; empty ones hide", async ({ page }) => {
    await page.goto("/weddings");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const headings = await page.locator("main h2").allTextContents();
    expect(headings).toEqual([
      "Every stage of your celebration",
      "Traditional, contemporary, or both",
      "What we take care of",
      "Work with us your way",
      "How we work",
      "Things we help you think through",
      "Why families choose us",
      "Recent celebrations",
      "Common questions",
      "Planning a 60th, 70th or 80th wedding ceremony?",
    ]);
    // Testimonials are empty, so no section and no heading
    await expect(page.getByText("Words from families")).toHaveCount(0);
  });

  test("hero shows the eyebrow and highlights with only the Send an Enquiry button; the image slot is the arch fallback", async ({
    page,
  }) => {
    await page.goto("/weddings");
    await expect(page.getByText("Weddings by Iraivi Events").first()).toBeVisible();
    const hero = page.locator('[data-section="z3.home.hero"]');
    await expect(hero.getByRole("link")).toHaveCount(1); // Send an Enquiry
    await expect(hero.getByRole("button")).toHaveCount(0);
    for (const text of [
      "One point of contact",
      "Traditional and contemporary styles",
      "Easy to reach by call or WhatsApp",
    ]) {
      await expect(page.getByText(text, { exact: true }).first()).toBeVisible();
    }
    // No real photo yet: the fallback is a labelled block, not an image, so nothing can be broken
    await expect(
      page.getByRole("img", { name: "A wedding celebration planned by Iraivi Events" }),
    ).toBeVisible();
    const broken = await page.evaluate(
      () => Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).length,
    );
    expect(broken).toBe(0);
  });

  test("stage cards: Plan this opens the Contact form with the stage chosen and Details links to the anchors", async ({
    page,
  }) => {
    await useFreshIp(page);
    await page.goto("/weddings");
    const cards = page.locator("section[aria-labelledby='stages-heading'] li");
    await expect(cards).toHaveCount(3);
    for (const [index, id] of ["engagement", "wedding", "reception"].entries()) {
      await expect(cards.nth(index).getByRole("link", { name: /Details/ })).toHaveAttribute(
        "href",
        `/weddings/services#${id}`,
      );
    }
    await cards.nth(2).getByRole("link", { name: "Plan this" }).click();
    await expect(page).toHaveURL(/\/weddings\/contactus\?event=reception#enquiry$/);
    await expect(page.getByLabel("Type of celebration")).toHaveValue("Reception");
    await expect(page.locator("#enquiry")).toBeInViewport();
    await page.goBack();
    await page
      .locator("section[aria-labelledby='stages-heading'] li")
      .nth(0)
      .getByRole("link", { name: "Plan this" })
      .click();
    await expect(page.getByLabel("Type of celebration")).toHaveValue("Engagement");
  });

  test("the service grid and steps render from content", async ({ page }) => {
    await page.goto("/weddings");
    for (const title of [
      "Venue and hall",
      "Decoration and stage",
      "Catering coordination",
      "Photography and videography",
      "Guest welcome and stay",
      "On-the-day coordination",
    ]) {
      await expect(page.getByRole("heading", { level: 3, name: title })).toBeVisible();
    }
    const steps = page.locator("section[aria-labelledby='process-heading'] ol li");
    await expect(steps).toHaveCount(4);
    await expect(steps.nth(0)).toContainText("Tell us your plans");
    await expect(steps.nth(3)).toContainText("Enjoy your day");
  });

  test("the slim banner links to Milestone Weddings", async ({ page }) => {
    await page.goto("/weddings");
    const band = page.locator("section[aria-labelledby='other-services-heading']");
    await expect(
      band.getByText(
        "Our Milestone Weddings service is designed for these ceremonies at Thirukkadaiyur.",
      ),
    ).toBeVisible();
    await expect(band.getByRole("link", { name: "Visit Milestone Weddings" })).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur",
    );
    // The page's one teal contrast band is the "Work with us your way" band, not this banner
    const modes = page.locator("section[aria-labelledby='modes-heading']");
    expect(await modes.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      "rgb(20, 87, 92)",
    );
  });

  test("the enquiry form has guest count, venue and services, and sends them", async ({ page }) => {
    await useFreshIp(page);
    const marker = `Zone3${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.goto("/weddings/contactus");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();

    await page.getByLabel("Your name").fill(marker);
    await page.getByLabel("Phone number").fill("+91 99628 40408");
    await page.getByLabel("Type of celebration").selectOption("Engagement, wedding and reception");
    await page.getByLabel("Preferred date (optional)").fill("2027-02-14");
    await page.getByLabel("Number of guests").selectOption("50 to 100");
    await page
      .getByRole("combobox", { name: "Venue" })
      .selectOption("We need help finding a venue");
    await page.getByRole("checkbox", { name: "Catering" }).check();
    await page.getByRole("checkbox", { name: "Full wedding planning" }).check();
    await page.getByLabel("I agree to be contacted about my enquiry.").check();
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute(
      "href",
      "/weddings",
    );

    await expect.poll(() => readMails().some((m) => m.text.includes(marker))).toBe(true);
    const mail = readMails().find((m) => m.text.includes(marker));
    expect(mail?.text).toContain("Guests: 50 to 100");
    expect(mail?.text).toContain("Venue: We need help finding a venue");
    expect(mail?.text).toContain("Services: Catering, Full wedding planning");
    expect(mail?.text).toContain("Source: weddings-contact");
  });

  test("FAQ teaser shows four questions and links to the zone FAQs", async ({ page }) => {
    await page.goto("/weddings");
    const section = page.locator("section[aria-labelledby='faq-teaser-heading']");
    await expect(section.getByRole("button")).toHaveCount(4);
    await expect(section.getByRole("link", { name: "See all FAQs" })).toHaveAttribute(
      "href",
      "/weddings/faqs",
    );
  });

  test("has no horizontal scroll at 360px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/weddings");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
