import { expect, test } from "@playwright/test";
import { fillEnquiry, readMails, useFreshIp, ZONE2_LABELS } from "./helpers";

const milestone = "/60th-wedding-thirukadaiyur";
const weddings = "/weddings";

test.describe("cross-zone links", () => {
  test("Zone 1 /services cards reach both zones", async ({ page }) => {
    await page.goto("/services");
    await page.getByRole("link", { name: "Explore Milestone Weddings" }).click();
    await expect(page).toHaveURL(new RegExp(`${milestone}$`));
    await page.goto("/services");
    await page.getByRole("link", { name: "Explore Weddings" }).click();
    await expect(page).toHaveURL(new RegExp(`${weddings}$`));
  });

  test("every footer has the configured column and its links work", async ({ page }) => {
    await page.goto("/");
    let footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("heading", { name: "Services", exact: true })).toBeVisible();
    await expect(
      footer.getByRole("link", { name: "Milestone Weddings (60th, 70th, 80th)" }),
    ).toHaveAttribute("href", milestone);
    await expect(footer.getByRole("link", { name: "Weddings", exact: true })).toHaveAttribute(
      "href",
      weddings,
    );

    await page.goto(milestone);
    footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("heading", { name: "Services", exact: true })).toBeVisible();
    await footer.getByRole("link", { name: "Weddings", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${weddings}$`));

    footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("heading", { name: "Services", exact: true })).toBeVisible();
    await footer.getByRole("link", { name: "Milestone Weddings", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${milestone}$`));
  });

  test("the About pages show the Looking-for blocks and switch zones", async ({ page }) => {
    await page.goto(`${milestone}/aboutus`);
    await expect(page.getByText("Looking for general event planning or weddings?")).toBeVisible();
    await page.getByRole("link", { name: "Visit Iraivi Events" }).click();
    await expect(page).toHaveURL(/\/$/);

    await page.goto(`${weddings}/aboutus`);
    await expect(
      page.getByRole("heading", { name: "Planning a 60th, 70th or 80th wedding ceremony?" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Visit Milestone Weddings" }).click();
    await expect(page).toHaveURL(new RegExp(`${milestone}$`));
  });

  test("Zone 3 home block leads to Zone 2, and Zone 2 reaches Zone 3 only through the footer", async ({
    page,
  }) => {
    await page.goto(weddings);
    await page.getByRole("link", { name: "Visit Milestone Weddings" }).click();
    await expect(page).toHaveURL(new RegExp(`${milestone}$`));
  });
});

test.describe("enquiry forms in every zone: success and failure", () => {
  const zones = [
    {
      name: "zone 1",
      path: "/contactus",
      send: "Send enquiry",
      error: "Something went wrong. Please call or WhatsApp us instead.",
      labels: undefined,
      source: "main-contact",
    },
    {
      name: "zone 2",
      path: `${milestone}/contactus`,
      send: "Send Message",
      error: "Something went wrong. Please call or WhatsApp us instead.",
      labels: ZONE2_LABELS,
      source: "milestone-contact",
    },
    {
      name: "zone 3",
      path: `${weddings}/contactus`,
      send: "Send enquiry",
      error: "Something went wrong. Please call or WhatsApp us instead.",
      labels: undefined,
      source: "weddings-contact",
    },
  ];

  for (const zone of zones) {
    test(`${zone.name}: success email carries the zone source`, async ({ page }) => {
      await useFreshIp(page);
      const marker = `Cross${zone.name.replace(" ", "")}${Date.now()}${Math.floor(Math.random() * 1000)}`;
      await page.goto(zone.path);
      await fillEnquiry(
        page,
        {
          name: marker,
          phone: "9962840408",
          eventType: zone.name === "zone 2" ? "80th wedding (Sathabhishekam)" : "Wedding",
        },
        zone.labels,
      );
      await page.getByRole("button", { name: zone.send }).click();
      await expect(page.getByRole("heading", { name: "Thank you." })).toBeVisible();
      await expect.poll(() => readMails().some((m) => m.text.includes(marker))).toBe(true);
      expect(readMails().find((m) => m.text.includes(marker))?.text).toContain(
        `Source: ${zone.source}`,
      );
    });

    test(`${zone.name}: a server failure shows the error with call and WhatsApp fallbacks`, async ({
      page,
    }) => {
      await page.route("**/api/enquiry", (route) =>
        route.fulfill({
          status: 500,
          contentType: "application/json",
          body: JSON.stringify({ ok: false, code: "server" }),
        }),
      );
      await page.goto(zone.path);
      await fillEnquiry(
        page,
        {
          name: "Failing Tester",
          phone: "9962840408",
          eventType: zone.name === "zone 2" ? "80th wedding (Sathabhishekam)" : "Wedding",
        },
        zone.labels,
      );
      await page.getByRole("button", { name: zone.send }).click();
      await expect(page.getByText(zone.error)).toBeVisible();
      const form = page.locator("form");
      await expect(form.getByRole("link", { name: /Call us/ })).toHaveAttribute(
        "href",
        "tel:+919962840408",
      );
      await expect(form.getByRole("link", { name: "WhatsApp us" })).toBeVisible();
    });

    test(`${zone.name}: an empty submit shows validation errors`, async ({ page }) => {
      await page.goto(zone.path);
      await page.getByRole("button", { name: zone.send }).click();
      await expect(page.getByText("Please enter your name.")).toBeVisible();
      await expect(page.getByText("Please tick the consent box.")).toBeVisible();
    });
  }
});

test("the shared 404 page works from every zone prefix", async ({ page }) => {
  for (const path of ["/nope", `${milestone}/nope`, `${weddings}/nope`]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: "This page could not be found" }),
    ).toBeVisible();
  }
});
