import { useId } from "react";
import styles from "./ornaments.module.css";

/** Repeating geometric strip (stepped gopuram-like triangles). Decorative only. */
export function TempleBorder({ className }: { className?: string }) {
  const patternId = useId();
  return (
    <svg
      className={`${styles.temple} ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="20"
    >
      <defs>
        <pattern id={patternId} width="32" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 20L8 6l8 14Z" fill="currentColor" />
          <path d="M16 20l8-14 8 14Z" fill="currentColor" opacity="0.55" />
          <circle cx="8" cy="3" r="1.6" fill="currentColor" />
          <circle cx="24" cy="3" r="1.6" fill="currentColor" opacity="0.55" />
        </pattern>
      </defs>
      <rect width="100%" height="20" fill={`url(#${patternId})`} />
    </svg>
  );
}
