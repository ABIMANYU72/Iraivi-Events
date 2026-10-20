"use client";

import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./GlowPulse.module.css";
import { useActiveWhenVisible } from "./useInViewState";

type GlowPulseProps = {
  children: ReactNode;
  /** Diameter of the glow as a multiple of the content (default 2.2) */
  spread?: number;
  /** Seconds per breath (default 5) */
  seconds?: number;
  className?: string;
};

/** A soft warm light that slowly breathes behind its children, for diyas and lamps. */
export function GlowPulse({ children, spread = 2.2, seconds = 5, className }: GlowPulseProps) {
  const ref = useActiveWhenVisible<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      className={cx(styles.wrap, className)}
      data-active="true"
      style={{ "--glow-spread": spread, "--glow-seconds": `${seconds}s` } as CSSProperties}
    >
      <span className={styles.glow} aria-hidden="true" />
      <span className={styles.content}>{children}</span>
    </span>
  );
}
