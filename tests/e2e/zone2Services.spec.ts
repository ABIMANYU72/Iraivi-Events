import { expect, test } from "@playwright/test";

const base = "/60th-wedding-thirukadaiyur";

test.describe("zone 2 services", () => {
  test("renders the H1, intro, three ceremony sections and the selector", async ({ page }) => {
    await page.goto(`${base}/services`);
    await expect(page.getByRole("heading", { level: 1, name: "Our Services" })).toBeVisible();
    await expect(page).toHaveTitle("60th, 70th & 80th Wedding Ceremony Services | Iraivi Events");
    for (const id of ["shashtiabdapoorthi", "bheema-ratha-shanthi", "sathabhishekam"]) {
      const section = page.locator(`section#${id}`);
      await expect(section).toHaveCount(1);
      await expect(section.getByText("What your plan covers")).toBeVisible();
      for (const bullet of ["Venue options", "Rituals", "All arrangements"]) {
        await expect(section.getByText(bullet, { exact: true })).toBeVisible();
      }
    }
    await expect(page.getByRole("heading", { name: "Arrangement options" })).toBeVisible();
    await expect(page.getByTestId("package-summary")).toHaveText("50 Guests · Oru Kaalam · Basic");
  });

  test("anchors work from the home ceremony cards", async ({ page }) => {
    await page.goto(base);
    const cards = page.locator("section[aria-labelledby='ceremonies-heading'] li");
    await cards.nth(2).getByRole("link").click();
    await expect(page).toHaveURL(new RegExp(`${base}/services#sathabhishekam$`));
    await expect(page.locator("section#sathabhishekam")).toBeInViewport();
  });

  test("Plan this ceremony opens the Contact form with the ceremony chosen", async ({ page }) => {
    await page.goto(`${base}/services`);
    await page
      .locator("section#bheema-ratha-shanthi")
      .getByRole("link", { name: "Plan this ceremony" })
      .click();
    await expect(page).toHaveURL(new RegExp("/contactus\\?ceremony=70th#enquiry$"));
    await expect(page.getByLabel("Ceremony", { exact: true })).toHaveValue(
      "70th wedding (Bheema Ratha Shanthi)",
    );
    await expect(page.locator("#enquiry")).toBeInViewport();
  });

  test("gallery block links to the Our Works tabs", async ({ page }) => {
    await page.goto(`${base}/services`);
    await expect(
      page.getByRole("heading", { name: "What our arrangements look like" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "See Basic photos" })).toHaveAttribute(
      "href",
      `${base}/ourworks?service=basic#gallery`,
    );
    await expect(page.getByRole("link", { name: "See Premium photos" })).toHaveAttribute(
      "href",
      `${base}/ourworks?service=premium#gallery`,
    );
  });

  test("shows no inclusion list while packages.ts has none", async ({ page }) => {
    await page.goto(`${base}/services`);
    await expect(page.getByText("What is included")).toHaveCount(0);
  });
});
