import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactStrictMode: true,
  // pino spawns a worker thread for log rotation; it must not be bundled.
  serverExternalPackages: ["pino", "pino-roll", "nodemailer"],
};

export default nextConfig;
