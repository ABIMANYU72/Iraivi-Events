import { useId, type ReactNode } from "react";
import styles from "./ScallopBorder.module.css";

type ScallopBorderProps = {
  children: ReactNode;
  /** Width / height of the framed area, for example "4 / 3" */
  aspectRatio?: string;
  className?: string;
};

const SCALLOP = 14;

/**
 * A photo frame with a scalloped gold edge, for Zone 2 images. The scallops are four repeating
 * strips of half circles around the content, so the frame stretches to any size.
 */
export function ScallopBorder({ children, aspectRatio = "4 / 3", className }: ScallopBorderProps) {
  const id = useId();
  const across = `${id}-h`;
  const down = `${id}-v`;
  return (
    <div className={`${styles.frame} ${className ?? ""}`} style={{ padding: SCALLOP }}>
      <div className={styles.inner} style={{ aspectRatio }}>
        {children}
      </div>
      <svg
        className={styles.strip}
        data-edge="top"
        height={SCALLOP}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern id={across} width={SCALLOP * 2} height={SCALLOP} patternUnits="userSpaceOnUse">
            <circle cx={SCALLOP} cy={SCALLOP} r={SCALLOP} fill="currentColor" />
          </pattern>
          <pattern id={down} width={SCALLOP} height={SCALLOP * 2} patternUnits="userSpaceOnUse">
            <circle cx={SCALLOP} cy={SCALLOP} r={SCALLOP} fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height={SCALLOP} fill={`url(#${across})`} />
      </svg>
      <svg
        className={styles.strip}
        data-edge="bottom"
        height={SCALLOP}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="100%" height={SCALLOP} fill={`url(#${across})`} />
      </svg>
      <svg
        className={styles.strip}
        data-edge="left"
        width={SCALLOP}
        aria-hidden="true"
        focusable="false"
      >
        <rect width={SCALLOP} height="100%" fill={`url(#${down})`} />
      </svg>
      <svg
        className={styles.strip}
        data-edge="right"
        width={SCALLOP}
        aria-hidden="true"
        focusable="false"
      >
        <rect width={SCALLOP} height="100%" fill={`url(#${down})`} />
      </svg>
    </div>
  );
}
