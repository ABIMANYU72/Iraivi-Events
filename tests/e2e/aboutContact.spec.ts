import { expect, test } from "@playwright/test";
import { useFreshIp } from "./helpers";

test.describe("about page", () => {
  test("renders story, values and service area, but no team section", async ({ page }) => {
    await page.goto("/aboutus");
    await expect(
      page.getByRole("heading", { level: 1, name: "About Iraivi Events" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Our story" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "What we stand for" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Where we work" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Our team" })).toHaveCount(0);
  });
});

test.describe("contact page", () => {
  test("shows call and WhatsApp first, then the form", async ({ page }) => {
    await page.goto("/contactus");
    await expect(
      page.getByRole("heading", { level: 1, name: "Contact Iraivi Events" }),
    ).toBeVisible();
    const main = page.locator("main");
    // the number is both the large hero link and the Call card button; the hero one comes first
    const call = main.getByRole("link", { name: "+91 99628 40408" }).first();
    const whatsapp = main.getByRole("link", { name: "WhatsApp" });
    await expect(call).toHaveAttribute("href", "tel:+919962840408");
    await expect(whatsapp).toHaveAttribute("href", /^https:\/\/wa\.me\/919962840408/);
    const callBox = await call.boundingBox();
    const formBox = await page.getByRole("heading", { name: "Send us your enquiry" }).boundingBox();
    expect(callBox!.y).toBeLessThan(formBox!.y);
  });

  test("loads no Google Maps request before the Load map click", async ({ page }) => {
    const mapRequests: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("google.com/maps")) mapRequests.push(request.url());
    });
    await page.route("**/maps**", (route) => route.fulfill({ body: "<html></html>" }));
    await page.goto("/contactus");
    await page.waitForLoadState("networkidle");
    expect(mapRequests).toHaveLength(0);
    await page.getByRole("button", { name: "Load map" }).click();
    await expect(page.locator("iframe[title]")).toHaveCount(1);
    await expect.poll(() => mapRequests.length).toBeGreaterThan(0);
  });

  test("submits the enquiry form end to end", async ({ page }) => {
    await useFreshIp(page);
    await page.goto("/contactus");
    await page.getByLabel("Your name").fill("Asha Kumar");
    await page.getByLabel("Phone number").fill("99628 40408");
    await page.getByLabel("Type of celebration").selectOption("60th wedding (Shashtiabdapoorthi)");
    await page.getByLabel("I agree to be contacted about my enquiry.").check();
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
  });

  test("shows validation errors on an empty submit", async ({ page }) => {
    await page.goto("/contactus");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please enter a valid 10-digit mobile number.")).toBeVisible();
    await expect(page.getByText("Please choose a celebration type.")).toBeVisible();
    await expect(page.getByText("Please tick the consent box.")).toBeVisible();
  });
});
