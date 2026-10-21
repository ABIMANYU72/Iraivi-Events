import { defineConfig } from "@playwright/test";

/**
 * Gallery and testimonial tests that need content: they run against `next dev` with
 * SHOW_DEV_FIXTURES=true, because the dev fixtures never exist in a production build.
 * Run with `npm run test:e2e:fixtures` (stop any other `next dev` for this folder first: Next allows
 * one at a time). Set PLAYWRIGHT_CHANNEL=msedge (or chrome) to use an installed browser.
 */
const port = 3200;
const baseURL = `http://localhost:${port}`;
const channel = process.env.PLAYWRIGHT_CHANNEL || undefined;

export default defineConfig({
  testDir: "tests/e2e-fixtures",
  fullyParallel: true,
  workers: 3,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  retries: 0,
  reporter: [["list"]],
  use: { baseURL, trace: "retain-on-failure", reducedMotion: "reduce" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 }, channel } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
        channel,
      },
    },
  ],
  webServer: {
    command: `npx next dev --webpack -p ${port}`,
    url: baseURL,
    // A dev server already running on this port (with the fixtures on) is reused
    reuseExistingServer: true,
    timeout: 180_000,
    env: {
      SHOW_DEV_FIXTURES: "true",
      SITE_INDEXABLE: "false",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  },
});
