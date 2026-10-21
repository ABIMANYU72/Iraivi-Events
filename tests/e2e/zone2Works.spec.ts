import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const base = "/60th-wedding-thirukkadaiyur";
const manifest = JSON.parse(
  readFileSync(path.join(process.cwd(), "src/content/milestone/image-manifest.json"), "utf8"),
) as Record<string, unknown>;

// Images that failed to download from the live site are skipped, so expect what the manifest holds
const count = (level: string, total: number) =>
  Array.from(
    { length: total },
    (_, i) => `gallery/${level}/${String(i + 1).padStart(2, "0")}.webp`,
  ).filter((file) => file in manifest).length;
const basicCount = count("basic", 19);
const premiumCount = count("premium", 25);

test.describe("zone 2 our works", () => {
  test("renders the gallery with tabs, captions and downloaded images", async ({ page }) => {
    await page.goto(`${base}/ourworks`);
    await expect(page.getByRole("heading", { level: 1, name: "Our Gallery" })).toBeVisible();
    await expect(page).toHaveTitle("Our Works: Ceremony Photo Gallery | Iraivi Events");
    await expect(page.getByRole("tab", { name: "Basic Service Ceremonies" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const basic = page.getByRole("tabpanel", { name: "Basic Service Ceremonies" });
    await expect(basic.locator("li")).toHaveCount(basicCount);
    await expect(basic.getByText("Pooja Arrangement", { exact: true })).toBeVisible();
    await expect(basic.getByText("Prasadam Setup", { exact: true })).toBeVisible();
  });

  test("the premium tab shows the premium captions", async ({ page }) => {
    await page.goto(`${base}/ourworks`);
    await page.getByRole("tab", { name: "Premium Service Ceremonies" }).click();
    const premium = page.getByRole("tabpanel", { name: "Premium Service Ceremonies" });
    await expect(premium.locator("li")).toHaveCount(premiumCount);
    await expect(premium.getByText("Welcome Decoration", { exact: true })).toBeVisible();
    await expect(page).toHaveURL(/\?service=premium#gallery$/);
  });

  test("deep link ?service=premium opens Premium", async ({ page }) => {
    await page.goto(`${base}/ourworks?service=premium#gallery`);
    await expect(page.getByRole("tab", { name: "Premium Service Ceremonies" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page.getByRole("tabpanel", { name: "Premium Service Ceremonies" })).toBeVisible();
    const canonical = await page.locator("link[rel='canonical']").getAttribute("href");
    expect(canonical).toMatch(/\/ourworks$/);
  });

  test("first row loads eagerly and the rest lazily", async ({ page }) => {
    await page.goto(`${base}/ourworks`);
    const images = page.getByRole("tabpanel", { name: "Basic Service Ceremonies" }).locator("img");
    const loading = await images.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("loading")),
    );
    expect(loading.slice(0, 4)).toEqual(["eager", "eager", "eager", "eager"]);
    expect(loading.slice(4).every((value) => value === "lazy")).toBe(true);
  });

  test("lightbox opens, navigates by keyboard, traps focus and closes on Escape", async ({
    page,
  }) => {
    await page.goto(`${base}/ourworks`);
    const opener = page
      .getByRole("tabpanel", { name: "Basic Service Ceremonies" })
      .getByRole("button", { name: /Basic service ceremony: Pooja Arrangement/ });
    await opener.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Pooja Arrangement");
    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("Prasadam Setup");
    for (let i = 0; i < 8; i += 1) await page.keyboard.press("Tab");
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test("shows families' experiences and hides the empty case study block", async ({ page }) => {
    await page.goto(`${base}/ourworks`);
    await expect(page.getByRole("heading", { name: "Families' experiences" })).toBeVisible();
    await expect(page.getByText("Mr. & Mrs. Govidharajulu")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ceremony stories" })).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Planning your parents' ceremony? Ask us anything." }),
    ).toBeVisible();
  });

  test("case study routes 404 while none exist", async ({ page }) => {
    const response = await page.goto(`${base}/ourworks/sample-60th-wedding-ceremony`);
    expect(response?.status()).toBe(404);
  });
});
