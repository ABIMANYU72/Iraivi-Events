"use client";

import type { CSSProperties, ReactNode } from "react";
import { motionLimits } from "@/config/motion";
import { cx } from "@/lib/utils";
import styles from "./FloatLoop.module.css";
import { useActiveWhenVisible } from "./useInViewState";

type FloatLoopProps = {
  children: ReactNode;
  /** How far it bobs, in pixels. Kept between 6 and 10. */
  distance?: number;
  /** Seconds per bob. Kept between 6 and 9. */
  seconds?: number;
  /** Start offset in seconds, so neighbouring items do not move together */
  delay?: number;
  className?: string;
};

function clamp(value: number, range: { min: number; max: number }): number {
  return Math.min(range.max, Math.max(range.min, value));
}

/** A slow vertical bob for decorative items (6 to 10 px over 6 to 9 seconds). */
export function FloatLoop({
  children,
  distance = 8,
  seconds = 7,
  delay = 0,
  className,
}: FloatLoopProps) {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cx(styles.float, className)}
      data-active="true"
      style={
        {
          "--float-distance": `${clamp(distance, motionLimits.floatDistancePx)}px`,
          "--float-seconds": `${clamp(seconds, motionLimits.floatDurationS)}s`,
          "--float-delay": `${delay}s`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
