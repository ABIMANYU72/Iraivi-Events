import { useId } from "react";
import styles from "./graphics.module.css";

type TamilNaduMapProps = { className?: string };

/** A simplified, decorative outline of Tamil Nadu. It is a drawing, not a survey map. */
const OUTLINE =
  "M150 12L196 26L214 66L224 118L214 168L206 214L226 250L214 288L190 322L150 352L120 322L104 282L80 246L68 202L58 162L78 120L68 84L98 58L128 36Z";

/** Where Mayiladuthurai and Thirukkadaiyur sit on the east coast (as drawn). */
export const MAP_PIN = { x: 213, y: 226 };

/**
 * Stylised outline of Tamil Nadu with a dotted fill and gentle coast lines, for the "Where we work"
 * band. Colours come from tokens. Decorative: hidden from assistive technology.
 */
export function TamilNaduMap({ className }: TamilNaduMapProps) {
  const id = useId();
  const dots = `${id}-dots`;
  const clip = `${id}-clip`;
  return (
    <svg
      className={`${styles.accent} ${className ?? ""}`}
      viewBox="0 0 300 364"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={dots} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill="currentColor" />
        </pattern>
        <clipPath id={clip}>
          <path d={OUTLINE} />
        </clipPath>
      </defs>
      <path d={OUTLINE} fill="currentColor" opacity="0.12" />
      <rect
        width="300"
        height="364"
        fill={`url(#${dots})`}
        clipPath={`url(#${clip})`}
        opacity="0.55"
      />
      <path
        d={OUTLINE}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Coast lines in the Bay of Bengal and the Indian Ocean */}
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5">
        <path d="M238 70C246 112 244 160 232 206" />
        <path d="M250 74C260 120 258 168 246 214" />
        <path d="M170 372C186 366 200 352 212 338" />
      </g>
    </svg>
  );
}
