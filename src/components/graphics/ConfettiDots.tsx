"use client";

import type { CSSProperties } from "react";
import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import styles from "./ConfettiDots.module.css";

type ConfettiDotsProps = { className?: string };

/**
 * Written out, not random, so the server and the browser agree.
 * [left %, top %, size px, tone, float delay s, floats]
 */
const DOTS: Array<[number, number, number, "teal" | "rose" | "maroon", number, boolean]> = [
  [4, 12, 8, "rose", 0, true],
  [9, 70, 6, "teal", 1, false],
  [14, 36, 10, "teal", 2, true],
  [19, 86, 6, "rose", 0, false],
  [24, 20, 7, "maroon", 0, false],
  [31, 62, 9, "rose", 3, true],
  [37, 8, 6, "teal", 0, false],
  [43, 78, 8, "teal", 0, false],
  [49, 30, 6, "rose", 1.5, true],
  [55, 90, 7, "maroon", 0, false],
  [60, 14, 9, "teal", 0, false],
  [66, 54, 6, "rose", 0, false],
  [71, 82, 10, "rose", 2.5, true],
  [77, 26, 7, "teal", 0, false],
  [82, 66, 6, "maroon", 0, false],
  [87, 10, 8, "rose", 0.5, true],
  [91, 48, 9, "teal", 0, false],
  [95, 84, 6, "rose", 0, false],
  [28, 46, 5, "rose", 0, false],
  [74, 44, 5, "teal", 0, false],
];

/**
 * Tiny scattered dots in teal, rose gold and maroon, like confetti that has already landed.
 * A handful drift up and down a few pixels. Behind the content; invisible to the pointer.
 */
export function ConfettiDots({ className }: ConfettiDotsProps) {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`${styles.field} ${className ?? ""}`}
      data-active="true"
      aria-hidden="true"
    >
      {DOTS.map(([left, top, size, tone, delay, floats], index) => (
        <span
          key={index}
          className={styles.dot}
          data-tone={tone}
          data-float={floats}
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              "--dot-delay": `${delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
