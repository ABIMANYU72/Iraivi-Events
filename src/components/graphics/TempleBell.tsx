"use client";

import { useRevealOnView } from "@/components/motion/useInViewState";
import styles from "./TempleBell.module.css";

type TempleBellProps = { size?: number; className?: string };

/** A temple bell outline. It sways three times the first time it scrolls into view, then stays still. */
export function TempleBell({ size = 56, className }: TempleBellProps) {
  const ref = useRevealOnView<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      className={`${styles.bell} ${className ?? ""}`}
      style={{ width: size, height: size * 1.15 }}
      data-state="visible"
      aria-hidden="true"
    >
      <svg viewBox="0 0 56 64" className={styles.svg} focusable="false">
        <g className={styles.swing}>
          <path d="M28 2v8" />
          <circle cx="28" cy="12" r="3" />
          <path d="M10 46c0-18 6-30 18-30s18 12 18 30Z" />
          <path d="M6 46h44" />
          <path d="M14 36h28M18 26h20" opacity="0.55" />
          <circle cx="28" cy="52" r="3.4" className={styles.clapper} />
        </g>
      </svg>
    </span>
  );
}
