"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useInView } from "@/components/motion/useInView";

type CtaBannerGateProps = {
  /** The Contact page of the zone: the banner is not shown there, where the form itself is */
  hideOnPath: string;
  children: ReactNode;
};

function trim(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** The banner's wrapper while it is shown: it tells the CSS whether the banner is on screen. */
function LiveBox({ children }: { children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  return (
    <div ref={ref} data-cta-gate="" data-cta-live={inView ? "true" : "false"} data-print="hide">
      {children}
    </div>
  );
}

/**
 * Client wrapper around the banner. It hides the banner on the Contact page, and marks it
 * `data-cta-live="true"` while it is on screen, which is when the CSS plays its 2-second loop
 * (so nothing animates below the fold, and the banner is static until it is seen).
 */
export function CtaBannerGate({ hideOnPath, children }: CtaBannerGateProps) {
  const pathname = usePathname();
  if (trim(pathname) === trim(hideOnPath)) return null;
  return <LiveBox>{children}</LiveBox>;
}
