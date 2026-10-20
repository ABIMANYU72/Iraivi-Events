"use client";

import type { CSSProperties } from "react";
import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import styles from "./MarigoldPetals.module.css";

type MarigoldPetalsProps = { className?: string };

/**
 * Positions are written out, not random, so the server and the browser agree. Fourteen petals
 * keeps it light; use it in the hero and one other section at most.
 * [left %, delay s, duration s, size px, drift px, spin deg, tone]
 */
const PETALS: Array<[number, number, number, number, number, number, 0 | 1]> = [
  [6, 0, 15, 16, 36, 300, 0],
  [13, 4.5, 18, 20, -28, -260, 1],
  [21, 8, 16, 14, 44, 340, 0],
  [29, 1.5, 19, 22, -40, -300, 1],
  [37, 6.5, 14, 15, 30, 280, 0],
  [45, 10.5, 17, 18, -34, -320, 1],
  [52, 3, 20, 20, 46, 360, 0],
  [60, 7.5, 15, 14, -26, -240, 1],
  [68, 0.8, 18, 22, 38, 310, 0],
  [75, 5.5, 16, 16, -42, -290, 1],
  [82, 9, 19, 18, 32, 330, 0],
  [88, 2.2, 14, 15, -30, -270, 1],
  [94, 6, 17, 20, 40, 350, 0],
  [10, 12, 21, 14, -24, -250, 1],
];

/**
 * Marigold petals drifting slowly down the section. CSS only, fully behind the content and
 * invisible to the pointer. Paused while off screen and removed with reduced motion.
 */
export function MarigoldPetals({ className }: MarigoldPetalsProps) {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`${styles.field} ${className ?? ""}`}
      data-active="true"
      aria-hidden="true"
    >
      {PETALS.map(([left, delay, seconds, size, drift, spin, tone], index) => (
        <span
          key={index}
          className={styles.petal}
          data-tone={tone}
          style={
            {
              left: `${left}%`,
              width: size,
              height: size * 1.4,
              "--petal-delay": `${delay}s`,
              "--petal-seconds": `${seconds}s`,
              "--petal-drift": `${drift}px`,
              "--petal-spin": `${spin}deg`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 20 28" focusable="false">
            <path d="M10 1c6 5 9 12 0 26C1 13 4 6 10 1Z" fill="currentColor" />
            <path d="M10 6v17" stroke="var(--color-background)" strokeWidth="0.8" opacity="0.5" />
          </svg>
        </span>
      ))}
    </div>
  );
}
