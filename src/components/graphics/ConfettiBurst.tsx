import type { CSSProperties } from "react";
import styles from "./ConfettiBurst.module.css";

type ConfettiBurstProps = { className?: string };

/** [angle in degrees, distance in px, colour, size in px, delay in ms] */
const PIECES: Array<[number, number, "teal" | "rose" | "maroon", number, number]> = [
  [-80, 120, "rose", 8, 0],
  [-55, 150, "teal", 7, 40],
  [-30, 110, "maroon", 6, 80],
  [-10, 160, "rose", 9, 20],
  [15, 130, "teal", 6, 100],
  [40, 150, "rose", 8, 60],
  [65, 110, "maroon", 7, 120],
  [95, 140, "teal", 8, 30],
  [120, 120, "rose", 6, 90],
  [145, 160, "teal", 9, 10],
  [170, 120, "maroon", 7, 70],
  [195, 150, "rose", 6, 110],
  [220, 130, "teal", 8, 50],
  [245, 150, "rose", 7, 130],
];

/**
 * A short burst of tiny confetti that plays once, used when an enquiry is sent in Zone 3. CSS
 * only, behind pointer events, and not rendered at all with reduced motion.
 */
export function ConfettiBurst({ className }: ConfettiBurstProps) {
  return (
    <div className={`${styles.burst} ${className ?? ""}`} aria-hidden="true">
      {PIECES.map(([angle, distance, tone, size, delay], index) => {
        const radians = (angle * Math.PI) / 180;
        return (
          <span
            key={index}
            className={styles.piece}
            data-tone={tone}
            style={
              {
                width: size,
                height: size * 1.6,
                "--dx": `${Math.round(Math.cos(radians) * distance)}px`,
                "--dy": `${Math.round(Math.sin(radians) * distance)}px`,
                "--spin": `${(index % 2 === 0 ? 1 : -1) * (180 + index * 20)}deg`,
                animationDelay: `${delay}ms`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}
