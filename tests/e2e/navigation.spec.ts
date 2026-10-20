import { expect, test, type Page } from "@playwright/test";

const navTargets = [
  { label: "Home", path: "/", h1: /Celebrations planned with care/ },
  { label: "Services", path: "/services", h1: /Our Services/ },
  { label: "Our Works", path: "/ourworks", h1: /Our Works/ },
  { label: "About Us", path: "/aboutus", h1: /About Iraivi Events/ },
  { label: "Blog", path: "/blog", h1: /^Blog$/ },
  { label: "FAQs", path: "/faqs", h1: /Frequently Asked Questions/ },
  { label: "Contact", path: "/contactus", h1: /Contact Iraivi Events/ },
];

async function openNav(page: Page, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    return page.getByRole("dialog").getByRole("navigation");
  }
  return page.getByRole("banner").getByRole("navigation", { name: "Main navigation" });
}

test.describe("navigation", () => {
  for (const target of navTargets) {
    test(`nav link "${target.label}" reaches ${target.path}`, async ({ page, isMobile }) => {
      await page.goto(target.path === "/" ? "/services" : "/");
      const nav = await openNav(page, isMobile);
      await nav.getByRole("link", { name: target.label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${target.path === "/" ? "/$" : `${target.path}$`}`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(target.h1);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    });
  }

  test("footer service links point to the zone routes", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await expect(
      footer.getByRole("link", { name: "Milestone Weddings (60th, 70th, 80th)" }),
    ).toHaveAttribute("href", "/60th-wedding-thirukkadaiyur");
    await expect(footer.getByRole("link", { name: "Weddings", exact: true })).toHaveAttribute(
      "href",
      "/weddings",
    );
    await expect(footer.getByText(`© ${new Date().getFullYear()} Iraivi Events`)).toBeVisible();
  });

  test("Zone 3 is not built yet, so /weddings returns 404 while Zone 2 resolves", async ({
    page,
  }) => {
    expect((await page.goto("/weddings"))?.status()).toBe(404);
    expect((await page.goto("/60th-wedding-thirukkadaiyur"))?.status()).toBe(200);
  });

  test("the mobile menu closes on Escape and traps focus", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    // Tab past the last control wraps back inside the dialog
    for (let i = 0; i < 12; i += 1) await page.keyboard.press("Tab");
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});

test.describe("error pages", () => {
  test("the custom 404 page offers home, call and WhatsApp", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
    await expect(page.getByRole("link", { name: "Call +91 99628 40408" })).toHaveAttribute(
      "href",
      "tel:+919962840408",
    );
    await expect(page.getByRole("link", { name: "WhatsApp us" })).toBeVisible();
  });
});
