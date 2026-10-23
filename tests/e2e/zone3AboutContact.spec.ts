import { expect, test } from "@playwright/test";
import { readMails, useFreshIp } from "./helpers";

test.describe("zone 3 about", () => {
  test("renders the story, values and service area, with no team section", async ({ page }) => {
    await page.goto("/weddings/aboutus");
    await expect(
      page.getByRole("heading", { level: 1, name: "About Weddings by Iraivi Events" }),
    ).toBeVisible();
    await expect(page).toHaveTitle("About Weddings by Iraivi Events | Iraivi Events");
    await expect(page.getByRole("heading", { name: "Our approach" })).toBeVisible();
    await expect(
      page.getByText(
        "We listen to both families, respect their customs, and take care of the details so that everyone can be fully present on the day.",
      ),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "What we stand for" })).toBeVisible();
    for (const value of ["Warmth", "Respect for tradition", "Clarity", "Reliability"]) {
      await expect(page.getByRole("heading", { level: 3, name: value })).toBeVisible();
    }
    await expect(page.getByRole("heading", { name: "Our team" })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Where we work" })).toBeVisible();
  });

  test("shows the other services block and the closing CTA", async ({ page }) => {
    await page.goto("/weddings/aboutus");
    await expect(
      page.getByRole("heading", { name: "Planning a 60th, 70th or 80th wedding ceremony?" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Visit Milestone Weddings" })).toHaveAttribute(
      "href",
      "/60th-wedding-thirukkadaiyur",
    );
    await expect(
      page.getByRole("heading", { name: "Dreaming of your wedding day? Ask us anything." }),
    ).toBeVisible();
  });
});

test.describe("zone 3 contact", () => {
  test("shows call and WhatsApp first, the real address, social links and no hours", async ({
    page,
  }) => {
    await page.goto("/weddings/contactus");
    await expect(
      page.getByRole("heading", { level: 1, name: "Contact Iraivi Events" }),
    ).toBeVisible();
    const main = page.locator("main");
    // the number is both the large hero link and the Call card button; the hero one comes first
    const call = main.getByRole("link", { name: "+91 99628 40408" }).first();
    await expect(call).toHaveAttribute("href", "tel:+919962840408");
    const wa = main.getByRole("link", { name: "Chat on WhatsApp" });
    expect(decodeURIComponent((await wa.getAttribute("href")) ?? "")).toContain(
      "I would like to know about wedding planning.",
    );
    const callBox = await call.boundingBox();
    const formBox = await page
      .getByRole("heading", { name: "Tell us about your wedding" })
      .boundingBox();
    expect(callBox!.y).toBeLessThan(formBox!.y);
    await expect(main.getByText("159-A, Pattamangala Street").first()).toBeVisible();
    await expect(main.getByRole("link", { name: "YouTube" })).toBeVisible();
    await expect(page.getByText(/9:00 AM/)).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Hours" })).toHaveCount(0);
  });

  test("makes no Google Maps request before Load map is clicked", async ({ page }) => {
    const mapRequests: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("google.com/maps")) mapRequests.push(request.url());
    });
    await page.route("**/maps**", (route) => route.fulfill({ body: "<html></html>" }));
    await page.goto("/weddings/contactus");
    await page.waitForLoadState("load");
    await page.waitForTimeout(1500);
    expect(mapRequests).toHaveLength(0);
    await page.getByRole("button", { name: "Load map" }).click();
    await expect(page.locator("iframe[title]")).toHaveCount(1);
    await expect.poll(() => mapRequests.length).toBeGreaterThan(0);
  });

  test("the form submits end to end with the new fields", async ({ page }) => {
    await useFreshIp(page);
    const marker = `W3Contact${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.goto("/weddings/contactus");
    await page.getByLabel("Your name").fill(marker);
    await page.getByLabel("Phone number").fill("9962840408");
    await page.getByLabel("Type of celebration").selectOption("Reception");
    await page.getByLabel("Number of guests").selectOption("More than 100");
    await page.getByRole("combobox", { name: "Venue" }).selectOption("We have a venue");
    await page.getByRole("checkbox", { name: "Decoration and stage" }).check();
    await page.getByRole("checkbox", { name: "Accommodation for guests" }).check();
    await page.getByLabel("I agree to be contacted about my enquiry.").check();
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
    await expect.poll(() => readMails().some((m) => m.text.includes(marker))).toBe(true);
    const mail = readMails().find((m) => m.text.includes(marker));
    expect(mail?.text).toContain("Venue: We have a venue");
    expect(mail?.text).toContain("Services: Decoration and stage, Accommodation for guests");
    expect(mail?.text).toContain("Source: weddings-contact");
  });

  test("shows validation errors on an empty submit", async ({ page }) => {
    await useFreshIp(page);
    await page.goto("/weddings/contactus");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please choose a celebration type.")).toBeVisible();
    await expect(page.getByText("Please tick the consent box.")).toBeVisible();
  });

  test("has LocalBusiness data with the real address, no hours and no rating", async ({ page }) => {
    await page.goto("/weddings/contactus");
    const blocks = (
      await page.locator("script[type='application/ld+json']").allTextContents()
    ).join("");
    expect(blocks).toContain('"@type":"LocalBusiness"');
    expect(blocks).toContain("159-A, Pattamangala Street, Next to TRENDS");
    expect(blocks).toContain('"areaServed":["Mayiladuthurai","Thirukkadaiyur"]');
    expect(blocks).toContain("sameAs");
    expect(blocks).toContain('"url":"http://localhost:3100/weddings"');
    expect(blocks).not.toContain("openingHours");
    expect(blocks).not.toContain("aggregateRating");
  });
});
