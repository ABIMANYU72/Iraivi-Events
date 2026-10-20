"use client";

import type { CSSProperties } from "react";
import { useRevealOnView } from "@/components/motion/useInViewState";
import styles from "./LotusBloom.module.css";

type LotusBloomProps = {
  /** Petals in the outer ring: 5, 8 or 12. The inner ring has the same number. */
  petals?: 5 | 8 | 12;
  /** Width in pixels (default 96) */
  size?: number;
  className?: string;
};

const ORIGIN = "60px 84px";

/** Evenly spread angles for n petals, fanning from -78 to +78 degrees around straight up. */
function fan(count: number, spread: number): number[] {
  if (count === 1) return [0];
  return Array.from({ length: count }, (_, i) => -spread + (2 * spread * i) / (count - 1));
}

/**
 * A lotus that opens the first time it scrolls into view. Different petal counts let each
 * ceremony card have its own flower. Without JavaScript, or with reduced motion, it is already open.
 */
export function LotusBloom({ petals = 8, size = 96, className }: LotusBloomProps) {
  const ref = useRevealOnView<HTMLSpanElement>();
  const outer = fan(petals, 80);
  const inner = fan(petals, 56);
  return (
    <span
      ref={ref}
      className={`${styles.lotus} ${className ?? ""}`}
      style={{ width: size, height: size * 0.78 }}
      data-state="visible"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 94" className={styles.svg} focusable="false">
        <g className={styles.outer}>
          {outer.map((angle, i) => (
            <path
              key={`o${i}`}
              d="M60 84C48 66 48 38 60 14c12 24 12 52 0 70Z"
              className={styles.petal}
              style={{ "--angle": `${angle}deg`, transformOrigin: ORIGIN } as CSSProperties}
            />
          ))}
        </g>
        <g className={styles.inner}>
          {inner.map((angle, i) => (
            <path
              key={`i${i}`}
              d="M60 84C52 70 52 50 60 32c8 18 8 38 0 52Z"
              className={styles.petalInner}
              style={{ "--angle": `${angle}deg`, transformOrigin: ORIGIN } as CSSProperties}
            />
          ))}
        </g>
        <circle cx="60" cy="84" r="5" className={styles.heart} />
      </svg>
    </span>
  );
}
