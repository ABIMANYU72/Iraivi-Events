import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { seo } from "@/config/seo";
import { site } from "@/config/site";
import { colors } from "@/config/theme";
import { buildMetadata } from "@/lib/seo";
import "@/styles/globals.css";
import { TrackingScripts } from "@/components/layout/TrackingScripts";
import { fontVariables } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...buildMetadata({ path: "/", description: seo.defaultDescription }),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the mobile call bar sit above the home indicator on notched phones
  viewportFit: "cover",
  themeColor: colors.primary,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        {children}
        <TrackingScripts />
      </body>
    </html>
  );
}
