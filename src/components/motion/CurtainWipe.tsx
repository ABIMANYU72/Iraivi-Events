"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./CurtainWipe.module.css";
import { useRevealOnView } from "./useInViewState";

type CurtainWipeProps = {
  children: ReactNode;
  /** Which way the curtain leaves: sideways to the left, or upward */
  direction?: "left" | "up";
  className?: string;
};

/**
 * Reveals a picture the first time it scrolls into view by sliding a sandal curtain off it
 * (a transform, so it costs nothing in layout). The picture is in the page from the start: without
 * JavaScript, or with reduced motion, the curtain is simply never there.
 */
export function CurtainWipe({ children, direction = "left", className }: CurtainWipeProps) {
  const ref = useRevealOnView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cx(styles.wipe, className)}
      data-direction={direction}
      data-state="visible"
    >
      {children}
      <span className={styles.curtain} aria-hidden="true" />
    </div>
  );
}
