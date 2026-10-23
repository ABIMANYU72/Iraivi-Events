import { expect, test } from "@playwright/test";

const base = "/60th-wedding-thirukkadaiyur";

test.describe("zone 2 shell", () => {
  test("Zone 1 services cards reach Zone 2", async ({ page }) => {
    await page.goto("/services");
    await page.getByRole("link", { name: "Explore Milestone Weddings" }).click();
    await expect(page).toHaveURL(new RegExp(`${base}$`));
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "60th, 70th & 80th wedding ceremonies at Thirukkadaiyur",
    );
  });

  test("shows the Zone 2 header with the zone switcher, and data-zone", async ({
    page,
    isMobile,
  }) => {
    await page.goto(base);
    await expect(page.locator("[data-zone='milestone']")).toHaveCount(1);
    if (!isMobile) {
      const banner = page.getByRole("banner");
      await expect(banner.getByRole("link", { name: "Services" })).toHaveAttribute(
        "href",
        `${base}/services`,
      );
      await expect(banner.getByRole("link", { name: "Back to Iraivi Events" })).toHaveCount(0);
      await banner.getByRole("button", { name: "Switch between Iraivi Events services" }).click();
      await banner
        .getByRole("link", { name: /^Iraivi Events/ })
        .last()
        .click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator("[data-zone='main']")).toHaveCount(1);
    }
  });

  test("footer has social icons, privacy link, no hours and the Zone 2 copyright", async ({
    page,
  }) => {
    await page.goto(base);
    const footer = page.getByRole("contentinfo");
    for (const label of ["Facebook", "Instagram", "WhatsApp", "YouTube"]) {
      await expect(footer.getByRole("link", { name: label })).toBeVisible();
    }
    await expect(footer.getByText(/9:00 AM/)).toHaveCount(0);
    await expect(
      footer.getByText(`© ${new Date().getFullYear()} Iraivi Events. All Rights Reserved.`),
    ).toBeVisible();
    await footer.getByRole("link", { name: "Privacy Policy" }).click();
    await expect(page).toHaveURL(/\/privacy-policy$/);
    await expect(page.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeVisible();
    await expect(page.getByText("Last updated: 20 October 2026")).toBeVisible();
  });

  test("Zone 1 footer links to the privacy policy and shows the real address", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy-policy",
    );
    await expect(footer.getByText("159-A, Pattamangala Street")).toBeVisible();
  });

  test("floating WhatsApp uses the Zone 2 message", async ({ page }) => {
    await page.goto(base);
    const href = await page
      .getByRole("link", { name: "Chat with us on WhatsApp" })
      .getAttribute("href");
    expect(decodeURIComponent(href ?? "")).toContain(
      "plan a 60th, 70th or 80th wedding ceremony at Thirukkadaiyur",
    );
  });
});
