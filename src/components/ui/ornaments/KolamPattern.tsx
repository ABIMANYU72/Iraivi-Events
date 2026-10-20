import { useId } from "react";
import styles from "./ornaments.module.css";

/** Subtle dot-and-loop background. Place absolutely inside a relatively positioned parent. */
export function KolamPattern({ className }: { className?: string }) {
  const patternId = useId();
  return (
    <svg
      className={`${styles.kolam} ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern id={patternId} width="48" height="48" patternUnits="userSpaceOnUse">
          <g fill="currentColor">
            <circle cx="6" cy="6" r="1.5" />
            <circle cx="30" cy="6" r="1.5" />
            <circle cx="18" cy="18" r="1.5" />
            <circle cx="42" cy="18" r="1.5" />
            <circle cx="6" cy="30" r="1.5" />
            <circle cx="30" cy="30" r="1.5" />
            <circle cx="18" cy="42" r="1.5" />
            <circle cx="42" cy="42" r="1.5" />
          </g>
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M6 6c6 0 12 6 12 12S12 30 6 30" />
            <path d="M30 6c6 0 12 6 12 12s-6 12-12 12" />
            <path d="M18 18c6 0 12 6 12 12s-6 12-12 12" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
