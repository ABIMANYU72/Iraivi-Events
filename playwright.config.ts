import { defineConfig, devices } from "@playwright/test";

const port = 3100;
// Set PLAYWRIGHT_CHANNEL=msedge (or chrome) to use an installed browser instead of the downloaded one.
const channel = process.env.PLAYWRIGHT_CHANNEL || undefined;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${port}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "mobile", use: { ...devices["Pixel 5"], channel } },
  ],
  // Dev mode: the enquiry API skips SMTP and returns success when SMTP is not configured.
  webServer: {
    command: `npx next dev -p ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { NEXT_PUBLIC_SITE_URL: `http://localhost:${port}`, ENABLE_E2E: "1" },
  },
});
