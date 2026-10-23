import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // 75 is the default; thumbnails in the gallery use 60 to save bytes on phones
  images: { qualities: [60, 75] },
  reactStrictMode: true,
  // pino spawns a worker thread for log rotation; it must not be bundled.
  serverExternalPackages: ["pino", "pino-roll", "nodemailer"],
  // The album pages are gone: the Gallery is one page per zone, with a carousel per service. An old
  // album address (/gallery/<slug>) goes to that zone's Gallery with a 301.
  async redirects() {
    return [
      { source: "/gallery/:slug", destination: "/gallery", statusCode: 301 },
      {
        source: "/60th-wedding-thirukkadaiyur/gallery/:slug",
        destination: "/60th-wedding-thirukkadaiyur/gallery",
        statusCode: 301,
      },
      { source: "/weddings/gallery/:slug", destination: "/weddings/gallery", statusCode: 301 },
    ];
  },
  // Frames: only this site, the privacy-enhanced YouTube player (after a click), the Google Maps
  // embed on the Contact pages and the Tag Manager noscript frame. Images are all local.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-src 'self' https://www.youtube-nocookie.com https://www.google.com https://maps.google.com https://www.googletagmanager.com",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
