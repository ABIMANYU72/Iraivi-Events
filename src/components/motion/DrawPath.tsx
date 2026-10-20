"use client";

import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./DrawPath.module.css";
import { useRevealOnView } from "./useInViewState";

type DrawPathProps = {
  /** SVG path data, one string per line to draw. They draw one after another. */
  paths: string[];
  viewBox: string;
  /** Stroke width in viewBox units (default 2) */
  strokeWidth?: number;
  /** Seconds each line takes to draw (default 1.2) */
  seconds?: number;
  /** Extra SVG shapes that stay put, for example markers at the end of a line */
  children?: ReactNode;
  className?: string;
};

/**
 * Draws line art in when it scrolls into view, by animating stroke-dashoffset. The line uses the
 * current text colour, so set `color` on it (or a parent) to a token. Decorative: hidden from
 * assistive technology. Fully drawn without JavaScript and with reduced motion.
 */
export function DrawPath({
  paths,
  viewBox,
  strokeWidth = 2,
  seconds = 1.2,
  children,
  className,
}: DrawPathProps) {
  const ref = useRevealOnView<SVGSVGElement>();
  return (
    <svg
      ref={ref}
      className={cx(styles.draw, className)}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-state="visible"
      style={{ "--draw-duration": `${seconds}s` } as CSSProperties}
    >
      {paths.map((d, index) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          className={styles.stroke}
          strokeWidth={strokeWidth}
          style={{ "--draw-index": index } as CSSProperties}
        />
      ))}
      {children}
    </svg>
  );
}
