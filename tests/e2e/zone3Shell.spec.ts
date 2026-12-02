import { expect, test, type Page } from "@playwright/test";

const token = (page: Page, name: string) =>
  page.evaluate(
    (variable) =>
      getComputedStyle(document.querySelector("[data-zone]") as Element)
        .getPropertyValue(variable)
        .trim()
        .toLowerCase(),
    name,
  );

test.describe("zone 3 shell and theme", () => {
  test("/weddings renders in rose gold and teal", async ({ page }) => {
    await page.goto("/weddings");
    await expect(page.locator("[data-zone='weddings']")).toHaveCount(1);
    expect(await token(page, "--color-accent")).toBe("#b76e79");
    expect(await token(page, "--color-accent-text")).toBe("#8a4650");
    expect(await token(page, "--color-secondary")).toBe("#14575c");
    // The shared base is unchanged
    expect(await token(page, "--color-primary")).toBe("#7a1f2b");
    expect(await token(page, "--color-background")).toBe("#fff9ee");
  });

  test("Zones 1 and 2 keep the gold palette and secondary falls back to maroon", async ({
    page,
  }) => {
    for (const path of ["/", "/60th-wedding-thirukadaiyur"]) {
      await page.goto(path);
      expect(await token(page, "--color-accent"), path).toBe("#c9962b");
      expect(await token(page, "--color-accent-text"), path).toBe("#8a5f10");
      expect(await token(page, "--color-secondary"), path).toBe("#7a1f2b");
    }
  });

  test("Zone 1 /services Weddings card now resolves to /weddings", async ({ page }) => {
    await page.goto("/services");
    await page.getByRole("link", { name: "Explore Weddings" }).click();
    await expect(page).toHaveURL(/\/weddings$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Your wedding, planned with warmth",
    );
  });

  test("shows the Zone 3 header, back link, footer and WhatsApp message", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/weddings");
    if (!isMobile) {
      const banner = page.getByRole("banner");
      await expect(banner.getByRole("link", { name: "Services" })).toHaveAttribute(
        "href",
        "/weddings/services",
      );
      await expect(banner.getByRole("link", { name: "Back to Iraivi Events" })).toHaveCount(0);
      await expect(
        banner.getByRole("button", { name: "Switch between Iraivi Events services" }),
      ).toBeVisible();
    }
    const footer = page.getByRole("contentinfo");
    // The brand column is the logo before the wordmark, with no tagline or paragraph under it
    const brand = footer.getByRole("link", { name: "Iraivi Events weddings home" });
    await expect(brand).toHaveAttribute("href", "/weddings");
    await expect(brand.getByRole("img", { name: "Iraivi Events wedding logo" })).toBeVisible();
    await expect(brand).toContainText("Iraivi Events");
    await expect(footer.getByText(/We plan weddings, engagements and receptions/)).toHaveCount(0);
    await expect(footer.getByText("Call or WhatsApp us to start planning.")).toHaveCount(0);
    for (const label of ["Facebook", "Instagram", "WhatsApp", "YouTube"]) {
      await expect(footer.getByRole("link", { name: label })).toBeVisible();
    }
    await expect(footer.getByText(/9:00 AM/)).toHaveCount(0);
    await expect(
      footer.getByText(`© ${new Date().getFullYear()} Iraivi Events. All Rights Reserved.`),
    ).toBeVisible();
    const wa = await page
      .getByRole("link", { name: "Chat with us on WhatsApp" })
      .getAttribute("href");
    expect(decodeURIComponent(wa ?? "")).toContain("I would like to know about wedding planning.");
  });

  test("has a metadata title that bypasses the template", async ({ page }) => {
    await page.goto("/weddings");
    await expect(page).toHaveTitle(
      "Weddings by Iraivi Events | Wedding Planner in Mayiladuthurai & Thirukadaiyur",
    );
  });
});
