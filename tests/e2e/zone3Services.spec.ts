import { expect, test } from "@playwright/test";

test.describe("zone 3 services", () => {
  test("renders the H1, three planning modes and the stage sections", async ({ page }) => {
    await page.goto("/weddings/services");
    await expect(page.getByRole("heading", { level: 1, name: "Our Services" })).toBeVisible();
    await expect(page).toHaveTitle("Wedding Planning Services in Mayiladuthurai | Iraivi Events");
    await expect(page.getByRole("heading", { name: "How you can work with us" })).toBeVisible();
    for (const title of ["Full wedding planning", "Selected services", "Day-of coordination"]) {
      await expect(page.getByRole("heading", { level: 3, name: title })).toBeVisible();
    }
    for (const id of ["engagement", "wedding", "reception"]) {
      const section = page.locator(`section#${id}`);
      await expect(section).toHaveCount(1);
      await expect(section.getByText("What we can arrange")).toBeVisible();
      await expect(section.locator("li")).toHaveCount(6);
      await expect(section.locator("li").first()).toHaveText("Venue and hall");
      await expect(section.locator("li").last()).toHaveText("On-the-day coordination");
    }
    await expect(page.getByRole("heading", { name: "Customs and timings" })).toBeVisible();
    await expect(
      page.getByText(
        "Your families' customs and your priest's timings guide the ceremony. We arrange everything around them.",
      ),
    ).toBeVisible();
    await expect(page.locator("section[aria-labelledby='process-heading'] ol li")).toHaveCount(4);
  });

  test("anchors work from the home stage cards", async ({ page }) => {
    await page.goto("/weddings");
    const cards = page.locator("section[aria-labelledby='stages-heading'] li");
    await cards
      .nth(1)
      .getByRole("link", { name: /Details/ })
      .click();
    await expect(page).toHaveURL(/\/weddings\/services#wedding$/);
    await expect(page.locator("section#wedding")).toBeInViewport();
  });

  test("Plan this opens the Contact form with the event type chosen", async ({ page }) => {
    await page.goto("/weddings/services");
    await page.locator("section#engagement").getByRole("link", { name: "Plan this" }).click();
    await expect(page).toHaveURL(/\/weddings\/contactus\?event=engagement#enquiry$/);
    await expect(page.getByLabel("Type of celebration")).toHaveValue("Engagement");
    await expect(page.locator("#enquiry")).toBeInViewport();
  });

  test("has a teal contrast band and the closing CTA", async ({ page }) => {
    await page.goto("/weddings/services");
    // The quiet customs band is sandal; the guests band is the page's teal contrast band
    const band = page.locator("section[aria-labelledby='guests-heading']");
    expect(await band.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      "rgb(20, 87, 92)",
    );
    await expect(
      page.getByRole("heading", { name: "Dreaming of your wedding day? Ask us anything." }),
    ).toBeVisible();
  });
});
