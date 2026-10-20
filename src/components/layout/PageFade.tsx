"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import styles from "./PageFade.module.css";

// True once any page has been shown in this tab, so later pages know they arrived by navigation
let navigated = false;

/**
 * A 200ms opacity fade between pages. It wraps only the page content, and a new element is made
 * for each path, so the header and footer never reload or flash. The first page of a visit is
 * never faded (it would only delay what the visitor came to see); pages reached by clicking a
 * link fade in. Opacity only, never blocks a click, and shortened with reduced motion.
 */
export function PageFade({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    navigated = true;
  }, []);
  return (
    <div key={pathname} className={styles.page} data-fade={navigated}>
      {children}
    </div>
  );
}
