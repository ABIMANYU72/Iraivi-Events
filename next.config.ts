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
    const zone = "/60th-wedding-thirukadaiyur";
    return [
      // Old spellings keep working with a 301 now that every page uses one spelling.
      {
        source: `${zone}/blog/60th-marriage-thirukadaiyur-sashtiabdapoorthi-guide`,
        destination: `${zone}/blog/60th-marriage-thirukadaiyur-shashtiabdapoorthi-guide`,
        statusCode: 301,
      },
      {
        source: `${zone}/blog/70th-marriage-thirukadaiyur-bheemaratha-shanthi`,
        destination: `${zone}/blog/70th-marriage-thirukadaiyur-bheema-ratha-shanthi`,
        statusCode: 301,
      },
      {
        source: `${zone}/blog/80th-marriage-thirukadaiyur-sadabhishekam`,
        destination: `${zone}/blog/80th-marriage-thirukadaiyur-sathabhishekam`,
        statusCode: 301,
      },
      {
        source: `${zone}/blog/sashtiabdapoorthi-vs-bheemaratha-shanthi-vs-sadabhishekam`,
        destination: `${zone}/blog/shashtiabdapoorthi-vs-bheema-ratha-shanthi-vs-sathabhishekam`,
        statusCode: 301,
      },
      {
        source: "/60th-wedding-thirukkadaiyur/:path*",
        destination: `${zone}/:path*`,
        statusCode: 301,
      },
      { source: "/gallery/:slug", destination: "/gallery", statusCode: 301 },
      {
        source: "/60th-wedding-thirukadaiyur/gallery/:slug",
        destination: "/60th-wedding-thirukadaiyur/gallery",
        statusCode: 301,
      },
      { source: "/weddings/gallery/:slug", destination: "/weddings/gallery", statusCode: 301 },
      // There is one About page, in the same way.
      { source: `${zone}/aboutus`, destination: "/aboutus?from=milestone", statusCode: 301 },
      { source: "/weddings/aboutus", destination: "/aboutus?from=weddings", statusCode: 301 },
      // There is one Contact page; the old zone addresses keep their site's navbar and footer.
      { source: `${zone}/contactus`, destination: "/contactus?from=milestone", statusCode: 301 },
      { source: "/weddings/contactus", destination: "/contactus?from=weddings", statusCode: 301 },
      { source: "/index.php", destination: "/", statusCode: 301 },
      { source: "/gallery.php", destination: "/gallery", statusCode: 301 },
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
