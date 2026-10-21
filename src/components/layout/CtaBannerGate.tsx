"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

type CtaBannerGateProps = {
  /** The Contact page of the zone: the banner is not shown there, where the form itself is */
  hideOnPath: string;
  children: ReactNode;
};

function trim(path: string): string {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/**
 * Client wrapper around the banner. It hides the banner on the Contact page, and on devices
 * without hover it marks the banner as seen the first time it scrolls into view so the CSS can
 * play the light sweep once (there is no hover to trigger it).
 */
export function CtaBannerGate({ hideOnPath, children }: CtaBannerGateProps) {
  const pathname = usePathname();
  const hidden = trim(pathname) === trim(hideOnPath);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || hidden || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.dataset.ctaSeen = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hidden, pathname]);

  if (hidden) return null;
  return (
    <div ref={ref} data-cta-gate="" data-print="hide">
      {children}
    </div>
  );
}
