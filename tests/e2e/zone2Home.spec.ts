import { expect, test } from "@playwright/test";
import { readMails, useFreshIp } from "./helpers";

const base = "/60th-wedding-thirukkadaiyur";

test.describe("zone 2 home", () => {
  test("has one H1 and the sections in the specified order", async ({ page }) => {
    await page.goto(base);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page).toHaveTitle("Thirukkadaiyur 60th & 80th Wedding Planner | Iraivi Events");
    const headings = await page.locator("main h2").allTextContents();
    expect(headings).toEqual([
      "Trusted for 60th & 80th Ceremonies",
      "Ceremonies we arrange",
      "Moments from our ceremonies",
      "How it works",
      "Ceremony Arrangement Options",
      "See the difference in our gallery",
      "Our Photo Gallery",
      "Client Testimonials",
      "About Us",
      "Why Families Trust Us",
      "Planning from another city?",
      "Common questions",
      "Contact Us",
    ]);
  });

  test("shows hero buttons, rating badge and trust stats", async ({ page }) => {
    await page.goto(base);
    await expect(page.getByRole("link", { name: "Call Now" }).first()).toHaveAttribute(
      "href",
      "tel:+919962840408",
    );
    await expect(page.getByRole("link", { name: "Share your details" })).toHaveAttribute(
      "href",
      "#enquiry",
    );
    await expect(page.getByText("Google 4.8 ★")).toBeVisible();
    for (const text of ["15+", "250+", "100%"]) {
      // each figure is in the page twice: the counting one and the full value for screen readers
      await expect(page.getByText(text, { exact: true }).first()).toBeVisible();
    }
  });

  test("ceremony cards link to the service anchors", async ({ page }) => {
    await page.goto(base);
    const cards = page.locator("section[aria-labelledby='ceremonies-heading'] li");
    await expect(cards).toHaveCount(3);
    await expect(cards.nth(0).getByRole("link")).toHaveAttribute(
      "href",
      `${base}/services#shashtiapthapoorthi`,
    );
    await expect(cards.nth(1).getByRole("link")).toHaveAttribute(
      "href",
      `${base}/services#bheema-ratha-shanthi`,
    );
    await expect(cards.nth(2).getByRole("link")).toHaveAttribute(
      "href",
      `${base}/services#sadabishekam`,
    );
  });

  test("images use next/image; the hero image is eager and the rest lazy", async ({ page }) => {
    await page.goto(base);
    const hero = page.getByRole("img", { name: "60th & 80th wedding ceremony at Thirukkadaiyur" });
    await expect(hero).toBeVisible();
    expect(await hero.getAttribute("loading")).not.toBe("lazy");
    expect(await hero.getAttribute("src")).toContain("/_next/image");
    const lazy = page.locator("main img[loading='lazy']");
    expect(await lazy.count()).toBeGreaterThan(5);
    const broken = await page.evaluate(
      () =>
        Array.from(document.images).filter((img) => img.complete && img.naturalWidth === 0).length,
    );
    expect(broken).toBe(0);
  });

  test("arrangement selector is keyboard operable, announces and prefills the form", async ({
    page,
  }) => {
    await useFreshIp(page);
    await page.goto(base);
    const summary = page.getByTestId("package-summary");
    await expect(summary).toHaveText("50 Guests · Oru Kaalam · Basic");
    await expect(summary).toHaveAttribute("aria-live", "polite");
    await expect(page.getByText("Your selection")).toBeVisible();
    await expect(
      page.getByText(
        "We will share what this arrangement includes and the cost when we talk. Call or send your details.",
      ),
    ).toBeVisible();

    await page.getByRole("radio", { name: "Oru Kaalam" }).focus();
    await page.keyboard.press("ArrowDown");
    await page.getByRole("radio", { name: "100 Guests" }).check({ force: true });
    await page.getByRole("radio", { name: "Premium" }).check({ force: true });
    await expect(summary).toHaveText("100 Guests · Irandu Kaalam · Premium");

    await page.getByRole("button", { name: "Ask about this arrangement" }).click();
    await expect(page.getByLabel("Number of guests")).toHaveValue("50 to 100");
    await expect(page.getByLabel("Your Message")).toHaveValue(
      "I would like to ask about this arrangement: 100 Guests · Irandu Kaalam · Premium",
    );
    await expect(page.getByLabel("Ceremony", { exact: true })).toHaveValue("Not sure yet");
    await expect(page.locator("#enquiry")).toBeInViewport();
  });

  test("the enquiry form sends guest count; invalid input shows errors", async ({ page }) => {
    await useFreshIp(page);
    const marker = `Zone2${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.goto(base);

    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please choose a celebration type.")).toBeVisible();

    await page.getByLabel("Your Name").fill(marker);
    await page.getByLabel("Your Phone Number").fill("+91 99628 40408");
    await page
      .getByLabel("Ceremony", { exact: true })
      .selectOption("60th wedding (Shashtiapthapoorthi)");
    await page.getByLabel("Number of guests").selectOption("More than 100");
    await page.getByLabel("I agree to be contacted about my enquiry.").check();
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", base);

    await expect.poll(() => readMails().some((m) => m.text.includes(marker))).toBe(true);
    const mail = readMails().find((m) => m.text.includes(marker));
    expect(mail?.text).toContain("Guests: More than 100");
    expect(mail?.text).toContain("Source: milestone-home");
  });

  test("FAQ teaser shows four questions and links to the zone FAQs", async ({ page }) => {
    await page.goto(base);
    const section = page.locator("section[aria-labelledby='faq-teaser-heading']");
    await expect(section.getByRole("button")).toHaveCount(4);
    await expect(section.getByRole("link", { name: "See all FAQs" })).toHaveAttribute(
      "href",
      `${base}/faqs`,
    );
  });

  test("has no horizontal scroll at 360px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(base);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
