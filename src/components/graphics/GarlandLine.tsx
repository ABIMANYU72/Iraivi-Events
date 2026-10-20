"use client";

import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import styles from "./GarlandLine.module.css";

type GarlandLineProps = { className?: string };

const WIDTH = 1440;
const SWAGS = 8;
const SPAN = WIDTH / SWAGS;
const DROP = 56;

/** A small flower: a ring of five petals around a centre. Drawn at the origin. */
const FLOWER_PETALS = [0, 72, 144, 216, 288];

/**
 * A drooping flower garland for the top edge of a section. The rope sags between pins, with a
 * flower and two leaves at the low point of each swag. It sways a fraction of a degree; with
 * reduced motion it is still. Rose gold rope and flowers, teal leaves in Zone 3.
 */
export function GarlandLine({ className }: GarlandLineProps) {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  const swags = Array.from({ length: SWAGS }, (_, i) => i);
  const rope = swags
    .map((i) => `M${i * SPAN} 6Q${i * SPAN + SPAN / 2} ${6 + DROP * 2} ${(i + 1) * SPAN} 6`)
    .join("");

  return (
    <div
      ref={ref}
      className={`${styles.garland} ${className ?? ""}`}
      data-active="true"
      aria-hidden="true"
    >
      <svg
        viewBox={`0 0 ${WIDTH} 96`}
        className={styles.svg}
        preserveAspectRatio="none"
        focusable="false"
      >
        <path
          d={rope}
          className={styles.rope}
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {swags.map((i) => {
          const x = i * SPAN + SPAN / 2;
          const y = 6 + DROP;
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-4 2C-22 -6 -32 8 -34 18 -20 18 -8 12 -4 2Z" className={styles.leaf} />
              <path d="M4 2C22 -6 32 8 34 18 20 18 8 12 4 2Z" className={styles.leaf} />
              {FLOWER_PETALS.map((angle) => (
                <ellipse
                  key={angle}
                  cx="0"
                  cy="-9"
                  rx="5"
                  ry="9"
                  transform={`rotate(${angle})`}
                  className={styles.petal}
                />
              ))}
              <circle r="4" className={styles.heart} />
            </g>
          );
        })}
        {swags.map((i) => (
          <circle key={`p${i}`} cx={i * SPAN} cy="6" r="4.5" className={styles.pin} />
        ))}
      </svg>
    </div>
  );
}
