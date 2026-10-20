"use client";

import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import styles from "./DiyaGlow.module.css";

type DiyaGlowProps = {
  /** Width of the diya in pixels (default 64) */
  size?: number;
  className?: string;
};

/**
 * A small clay lamp with a softly breathing glow and a barely moving flame. The glow and flicker
 * are slow and only run while the lamp is on screen; with reduced motion the lamp is still.
 */
export function DiyaGlow({ size = 64, className }: DiyaGlowProps) {
  const ref = useActiveWhenVisible<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      className={`${styles.diya} ${className ?? ""}`}
      style={{ width: size, height: size }}
      data-active="true"
      aria-hidden="true"
    >
      <span className={styles.glow} />
      <svg viewBox="0 0 64 64" className={styles.svg} focusable="false">
        <g className={styles.flame}>
          <path d="M32 6c7 9 9 16 0 25-9-9-7-16 0-25Z" className={styles.flameOuter} />
          <path d="M32 16c3 5 4 8 0 12-4-4-3-7 0-12Z" className={styles.flameInner} />
        </g>
        <path
          d="M6 36c0 10 11 18 26 18s26-8 26-18c-8 3-17 5-26 5S14 39 6 36Z"
          className={styles.bowl}
        />
        <path d="M6 36c8 3 17 5 26 5s18-2 26-5" className={styles.rim} fill="none" />
        <path d="M24 56h16l-2 5H26Z" className={styles.bowl} />
      </svg>
    </span>
  );
}
