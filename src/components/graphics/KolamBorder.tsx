import { useId } from "react";
import styles from "./graphics.module.css";

type KolamBorderProps = { className?: string };

/** A thin strip of linked kolam loops with dots, for the edge of a section. Colour is currentColor. */
export function KolamBorder({ className }: KolamBorderProps) {
  const id = useId();
  return (
    <svg
      className={`${styles.accent} ${className ?? ""}`}
      width="100%"
      height="28"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={id} width="56" height="28" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M0 14C10 14 14 4 28 4s18 10 28 10" />
            <path d="M0 14C10 14 14 24 28 24s18-10 28-10" />
            <path d="M20 14c0-4 4-6 8-6s8 2 8 6-4 6-8 6-8-2-8-6Z" opacity="0.7" />
          </g>
          <g fill="currentColor">
            <circle cx="28" cy="14" r="2.2" />
            <circle cx="0" cy="14" r="1.8" />
            <circle cx="56" cy="14" r="1.8" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="28" fill={`url(#${id})`} />
    </svg>
  );
}
