// `output: "standalone"` does not copy static assets. Run after `next build` so that
// `node .next/standalone/server.js` can serve CSS, JS, fonts and /public files.
import { cpSync, existsSync } from "node:fs";

const standalone = ".next/standalone";
if (!existsSync(standalone)) {
  process.stdout.write("No standalone output found, skipping asset copy.\n");
  process.exit(0);
}
cpSync(".next/static", `${standalone}/.next/static`, { recursive: true });
if (existsSync("public")) cpSync("public", `${standalone}/public`, { recursive: true });
process.stdout.write("Copied static assets into the standalone output.\n");
