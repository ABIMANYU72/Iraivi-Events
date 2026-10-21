// Runs Lighthouse (mobile) against a running production server and prints category scores.
// Usage: node scripts/lighthouse.mjs http://localhost:3300 / /services /faqs
// Set CHROME_PATH to a Chrome or Edge executable if it is not found automatically.
import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";

const [base, ...paths] = process.argv.slice(2);
if (!base || paths.length === 0) {
  process.stderr.write("Usage: node scripts/lighthouse.mjs <baseUrl> <path> [path...]\n");
  process.exit(1);
}

const chrome = await chromeLauncher.launch({
  chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
});
const rows = [];
try {
  for (const path of paths) {
    const result = await lighthouse(new URL(path, base).toString(), {
      port: chrome.port,
      output: "json",
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    });
    const categories = result?.lhr.categories ?? {};
    const score = (key) => Math.round((categories[key]?.score ?? 0) * 100);
    const failed = Object.values(result?.lhr.audits ?? {})
      .filter(
        (audit) =>
          audit.score !== null &&
          audit.score < 1 &&
          audit.scoreDisplayMode !== "informative" &&
          !audit.id.startsWith("lcp"),
      )
      .map((audit) => audit.id);
    rows.push({
      failedAudits: process.env.LH_DETAILS ? failed : undefined,
      path,
      performance: score("performance"),
      accessibility: score("accessibility"),
      bestPractices: score("best-practices"),
      seo: score("seo"),
      cls: Number((result?.lhr.audits["cumulative-layout-shift"]?.numericValue ?? 0).toFixed(3)),
      lcpMs: Math.round(result?.lhr.audits["largest-contentful-paint"]?.numericValue ?? 0),
    });
  }
} finally {
  await chrome.kill();
}
process.stdout.write(`${JSON.stringify(rows, null, 2)}\n`);
