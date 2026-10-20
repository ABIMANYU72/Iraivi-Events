import { useId } from "react";
import styles from "./graphics.module.css";

type GrainOverlayProps = {
  /** Opacity of the noise (default 0.03) */
  opacity?: number;
  className?: string;
};

/**
 * A fine film grain for richness on large flat colours. The noise is drawn once into a small tile
 * and repeated, so it costs almost nothing. Fills its parent; decorative.
 */
export function GrainOverlay({ opacity = 0.03, className }: GrainOverlayProps) {
  const uid = useId();
  const filterId = `${uid}-noise`;
  const patternId = `${uid}-tile`;
  return (
    <svg
      className={`${styles.fill} ${styles.text} ${className ?? ""}`}
      style={{ opacity }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={filterId} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern id={patternId} width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" filter={`url(#${filterId})`} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
