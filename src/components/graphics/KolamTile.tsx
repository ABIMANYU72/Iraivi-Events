import { useId } from "react";
import styles from "./graphics.module.css";

type KolamTileProps = {
  /** Size of one repeating tile in pixels (default 64) */
  size?: number;
  /** Opacity of the pattern; keep it faint, under 0.08 on text backgrounds */
  opacity?: number;
  className?: string;
};

/**
 * A repeatable kolam tile: a dot at each corner and the centre, joined by looping petals. Fills
 * its parent (give the parent position: relative). Colour is currentColor.
 */
export function KolamTile({ size = 64, opacity = 0.08, className }: KolamTileProps) {
  const id = useId();
  const half = size / 2;
  return (
    <svg
      className={`${styles.fill} ${styles.primary} ${className ?? ""}`}
      style={{ opacity }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="currentColor">
            <circle cx="0" cy="0" r="2" />
            <circle cx={size} cy="0" r="2" />
            <circle cx="0" cy={size} r="2" />
            <circle cx={size} cy={size} r="2" />
            <circle cx={half} cy={half} r="2.4" />
          </g>
          <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
            {/* Four petals leaving the centre dot and curling round the corners */}
            <path
              d={`M${half} ${half - 6}C${half + 18} ${half - 22} ${half + 22} ${half - 18} ${half + 6} ${half}`}
            />
            <path
              d={`M${half + 6} ${half}C${half + 22} ${half + 18} ${half + 18} ${half + 22} ${half} ${half + 6}`}
            />
            <path
              d={`M${half} ${half + 6}C${half - 18} ${half + 22} ${half - 22} ${half + 18} ${half - 6} ${half}`}
            />
            <path
              d={`M${half - 6} ${half}C${half - 22} ${half - 18} ${half - 18} ${half - 22} ${half} ${half - 6}`}
            />
            <circle cx={half} cy={half} r={half * 0.78} opacity="0.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
