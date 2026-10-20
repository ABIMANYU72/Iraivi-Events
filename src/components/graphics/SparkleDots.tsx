"use client";

import type { CSSProperties } from "react";
import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import styles from "./SparkleDots.module.css";

type SparkleDotsProps = { className?: string };

/** [left %, top %, size px, delay s] */
const SPARKLES: Array<[number, number, number, number]> = [
  [8, 22, 14, 0],
  [90, 64, 18, 1.4],
  [46, 90, 12, 2.6],
];

/**
 * Three small gold four-point sparkles that twinkle slowly. Decorative, behind the content, paused
 * while off screen and still with reduced motion. Colour is the zone accent.
 */
export function SparkleDots({ className }: SparkleDotsProps) {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`${styles.field} ${className ?? ""}`}
      data-active="true"
      aria-hidden="true"
    >
      {SPARKLES.map(([left, top, size, delay]) => (
        <svg
          key={left}
          viewBox="0 0 24 24"
          className={styles.sparkle}
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              "--delay": `${delay}s`,
            } as CSSProperties
          }
          focusable="false"
        >
          <path
            d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}
