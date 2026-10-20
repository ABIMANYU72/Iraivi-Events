import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const smtpPort = 2525;
const baseURL = `http://localhost:${port}`;
// Set PLAYWRIGHT_CHANNEL=msedge (or chrome) to use an installed browser instead of the downloaded one.
const channel = process.env.PLAYWRIGHT_CHANNEL || undefined;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  // A cold production server and many parallel browsers can make the first requests slow
  workers: 3,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  retries: 0,
  reporter: [["list"]],
  // Reduced motion keeps smooth-scroll animations from making position assertions flaky
  use: { baseURL, trace: "retain-on-failure", reducedMotion: "reduce" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "mobile", use: { ...devices["Pixel 5"], channel } },
  ],
  // e2e runs against a production build, as deployed, with a local SMTP sink standing in for the
  // real mail server so enquiry emails can be asserted.
  webServer: [
    {
      command: "node tests/e2e/smtp-sink.mjs",
      port: smtpPort,
      reuseExistingServer: false,
      env: { SMTP_SINK_PORT: String(smtpPort) },
    },
    {
      command: `npm run build && npx next start -p ${port}`,
      url: baseURL,
      reuseExistingServer: false,
      timeout: 300_000,
      env: {
        NEXT_PUBLIC_SITE_URL: baseURL,
        SITE_INDEXABLE: "false",
        SMTP_HOST: "127.0.0.1",
        SMTP_PORT: String(smtpPort),
        SMTP_SECURE: "false",
        SMTP_USER: "test",
        SMTP_PASS: "test",
        ENQUIRY_TO_EMAIL: "owner@example.test",
        ENQUIRY_FROM_EMAIL: "no-reply@example.test",
      },
    },
  ],
});
