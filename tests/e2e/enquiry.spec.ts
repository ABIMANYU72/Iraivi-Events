import { expect, test } from "@playwright/test";
import { fillEnquiry, randomIp, readMails, useFreshIp } from "./helpers";

test.describe("enquiry form", () => {
  test("sends a valid enquiry and shows the success message with fallbacks", async ({ page }) => {
    await useFreshIp(page);
    const marker = `Marker${Date.now()}${Math.floor(Math.random() * 1000)}`;
    await page.goto("/contactus");
    await fillEnquiry(page, {
      name: marker,
      phone: "+91 99628 40408",
      eventType: "80th wedding (Sadabishekam)",
      message: "Please call after 5 pm",
    });
    await page.getByRole("button", { name: "Send enquiry" }).click();

    await expect(page.getByText(/Thank you\. We have received your enquiry/)).toBeVisible();
    const form = page.locator("form");
    await expect(form.getByRole("link", { name: /Call us/ })).toHaveAttribute(
      "href",
      "tel:+919962840408",
    );
    await expect(form.getByRole("link", { name: "WhatsApp us" })).toBeVisible();

    await expect
      .poll(() => readMails().filter((mail) => mail.text.includes(marker)).length)
      .toBe(1);
    const mail = readMails().find((m) => m.text.includes(marker));
    expect(mail?.to).toContain("owner@example.test");
    expect(mail?.subject).toBe("New enquiry: 80th wedding (Sadabishekam)");
    expect(mail?.text).toContain("Phone: 9962840408");
    expect(mail?.text).toContain("Source: main-contact");
  });

  test("shows inline validation errors and does not send", async ({ page }) => {
    await useFreshIp(page);
    await page.goto("/contactus");
    await page.getByLabel("Your name").fill("Asha");
    await page.getByLabel("Phone number").fill("12345");
    await page.getByRole("button", { name: "Send enquiry" }).click();

    const phone = page.getByLabel("Phone number");
    await expect(page.getByText("Please enter a valid 10-digit mobile number.")).toBeVisible();
    await expect(phone).toHaveAttribute("aria-invalid", "true");
    await expect(phone).toBeFocused();
    const describedBy = await phone.getAttribute("aria-describedby");
    await expect(page.locator(`[id="${describedBy}"]`)).toContainText("valid 10-digit");
    await expect(page.getByText(/Thank you\. We have received/)).toHaveCount(0);
  });

  test("home page form works from the CTA band", async ({ page }) => {
    await useFreshIp(page);
    await page.goto("/");
    await fillEnquiry(page, { name: "Home Tester", phone: "9962840408", eventType: "Wedding" });
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText(/Thank you\. We have received your enquiry/)).toBeVisible();
  });
});

test.describe("enquiry API", () => {
  const payload = {
    name: "Api Tester",
    phone: "9962840408",
    eventType: "Wedding",
    preferredDate: "",
    message: "",
    consent: true,
    website: "",
    source: "main-home",
  };

  test("rejects invalid input on the server", async ({ request }) => {
    const response = await request.post("/api/enquiry", {
      headers: { "x-forwarded-for": randomIp() },
      data: { ...payload, name: "", phone: "123" },
    });
    expect(response.status()).toBe(422);
    const body = await response.json();
    expect(body.errors.name).toBe("Please enter your name.");
    expect(body.errors.phone).toBe("Please enter a valid 10-digit mobile number.");
  });

  test("answers a honeypot submission with success but sends no email", async ({ request }) => {
    const marker = `Honeypot${Date.now()}`;
    const response = await request.post("/api/enquiry", {
      headers: { "x-forwarded-for": randomIp() },
      data: { ...payload, name: marker, website: "https://spam.example" },
    });
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    // Give a stray send a moment to show up before asserting nothing arrived
    await new Promise((resolve) => setTimeout(resolve, 1500));
    expect(readMails().some((mail) => mail.text.includes(marker))).toBe(false);
  });

  test("the 6th rapid submission is rate limited", async ({ request }) => {
    const headers = { "x-forwarded-for": randomIp() };
    for (let attempt = 1; attempt <= 5; attempt += 1) {
      const ok = await request.post("/api/enquiry", { headers, data: payload });
      expect(ok.status(), `attempt ${attempt}`).toBe(200);
    }
    const sixth = await request.post("/api/enquiry", { headers, data: payload });
    expect(sixth.status()).toBe(429);
    expect(await sixth.json()).toEqual({ ok: false, code: "rate_limited" });
  });
});
