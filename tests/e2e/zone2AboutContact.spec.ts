import { expect, test } from "@playwright/test";
import { fillEnquiry, readMails, useFreshIp, ZONE2_LABELS } from "./helpers";

const base = "/60th-wedding-thirukadaiyur";

test.describe("zone 2 about", () => {
  test("renders the copy, ceremony links, stats and back link", async ({ page }) => {
    await page.goto(`${base}/aboutus`);
    await expect(
      page.getByRole("heading", { level: 1, name: "About Iraivi Events" }),
    ).toBeVisible();
    await expect(page).toHaveTitle("About Iraivi Events | Iraivi Events");
    for (const text of [
      "Dedicated to honoring your precious milestones by blending tradition with care.",
      "Our Approach",
      "Our Commitment",
      "Our Experience",
    ]) {
      await expect(page.getByText(text)).toBeVisible();
    }
    await expect(page.getByRole("heading", { name: "Our ceremonies" })).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Sathabhishekam \(80th wedding ceremony\)/ }),
    ).toHaveAttribute("href", `${base}/services#sathabhishekam`);
    await expect(page.getByRole("heading", { name: "Why Families Trust Us" })).toBeVisible();
    await expect(page.getByText("250+", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Looking for general event planning or weddings?")).toBeVisible();
    await expect(page.getByRole("link", { name: "Visit Iraivi Events" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});

test.describe("zone 2 contact", () => {
  test("shows call and WhatsApp first, real address, social links and no hours", async ({
    page,
  }) => {
    await page.goto(`${base}/contactus`);
    await expect(page.getByRole("heading", { level: 1, name: "Contact Us" })).toBeVisible();
    await expect(page).toHaveTitle("Contact Iraivi Events, Thirukadaiyur | Iraivi Events");
    const main = page.locator("main");
    // the number is both the large hero link and the Call card button; the hero one comes first
    const call = main.getByRole("link", { name: "+91 99628 40408" }).first();
    await expect(call).toHaveAttribute("href", "tel:+919962840408");
    const wa = main.getByRole("link", { name: "Chat on WhatsApp" });
    expect(decodeURIComponent((await wa.getAttribute("href")) ?? "")).toContain(
      "60th, 70th or 80th wedding ceremony at Thirukadaiyur",
    );
    const callBox = await call.boundingBox();
    const formBox = await page.getByRole("heading", { name: "Share your details" }).boundingBox();
    expect(callBox!.y).toBeLessThan(formBox!.y);
    await expect(main.getByText("159-A, Pattamangala Street").first()).toBeVisible();
    await expect(main.getByText("Next to TRENDS").first()).toBeVisible();
    await expect(main.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/60th.80thwedding",
    );
    await expect(page.getByText(/9:00 AM/)).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Hours" })).toHaveCount(0);
  });

  test("makes no Google Maps request before Load map is clicked", async ({ page }) => {
    const mapRequests: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("google.com/maps")) mapRequests.push(request.url());
    });
    await page.route("**/maps**", (route) => route.fulfill({ body: "<html></html>" }));
    await page.goto(`${base}/contactus`);
    await page.waitForLoadState("load");
    await page.waitForTimeout(1500);
    expect(mapRequests).toHaveLength(0);
    await page.getByRole("button", { name: "Load map" }).click();
    await expect(page.locator("iframe[title]")).toHaveCount(1);
    await expect.poll(() => mapRequests.length).toBeGreaterThan(0);
    expect(mapRequests[0]).toContain("159-A+Pattamangala+Street");
  });

  test("the form submits end to end with a guest count", async ({ page }) => {
    await useFreshIp(page);
    const marker = `Contact${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.goto(`${base}/contactus`);
    await fillEnquiry(
      page,
      {
        name: marker,
        phone: "9962840408",
        eventType: "80th wedding (Sathabhishekam)",
      },
      ZONE2_LABELS,
    );
    await page.getByLabel("Number of guests", { exact: true }).selectOption("Up to 50");
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
    await expect.poll(() => readMails().some((m) => m.text.includes(marker))).toBe(true);
    const mail = readMails().find((m) => m.text.includes(marker));
    expect(mail?.text).toContain("Guests: Up to 50");
    expect(mail?.text).toContain("Source: milestone-contact");
  });

  test("has LocalBusiness data with the real address and no hours or rating", async ({ page }) => {
    await page.goto(`${base}/contactus`);
    const blocks = (
      await page.locator("script[type='application/ld+json']").allTextContents()
    ).join("");
    expect(blocks).toContain('"@type":"LocalBusiness"');
    expect(blocks).toContain("159-A, Pattamangala Street, Next to TRENDS");
    expect(blocks).toContain('"addressLocality":"Mayiladuthurai"');
    expect(blocks).toContain('"areaServed":["Thirukadaiyur","Mayiladuthurai"]');
    expect(blocks).toContain("sameAs");
    expect(blocks).not.toContain("openingHours");
    expect(blocks).not.toContain("aggregateRating");
  });
});
