"use client";

import { useRevealOnView } from "@/components/motion/useInViewState";
import styles from "./PinGlow.module.css";

type PinGlowProps = { className?: string };

/**
 * A map pin with a soft ring that pulses three times and then stops, starting when the pin is on
 * screen. Still with reduced motion. Position it with the className (absolute, inside the map).
 */
export function PinGlow({ className }: PinGlowProps) {
  const ref = useRevealOnView<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      className={`${styles.pin} ${className ?? ""}`}
      data-state="visible"
      aria-hidden="true"
    >
      <span className={styles.ring} />
      <svg viewBox="0 0 24 32" className={styles.svg} focusable="false">
        <path d="M12 1C6 1 2 5.4 2 11c0 7.5 10 20 10 20s10-12.5 10-20C22 5.4 18 1 12 1Z" />
        <circle cx="12" cy="11" r="4" className={styles.hole} />
      </svg>
    </span>
  );
}
