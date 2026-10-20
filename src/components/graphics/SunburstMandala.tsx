"use client";

import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import styles from "./SunburstMandala.module.css";

type SunburstMandalaProps = {
  /** Opacity, kept very low so it never competes with text (default 0.08) */
  opacity?: number;
  className?: string;
};

const CENTRE = 200;

/** One petal or ray pointing straight up from the centre, between two radii. */
function petal(inner: number, outer: number, width: number): string {
  const mid = (inner + outer) / 2;
  return (
    `M${CENTRE} ${CENTRE - outer}` +
    `C${CENTRE + width} ${CENTRE - mid} ${CENTRE + width / 2} ${CENTRE - inner} ${CENTRE} ${CENTRE - inner}` +
    `C${CENTRE - width / 2} ${CENTRE - inner} ${CENTRE - width} ${CENTRE - mid} ${CENTRE} ${CENTRE - outer}Z`
  );
}

/** A ring of identical petals, each rotated into place. */
function Ring({
  count,
  inner,
  outer,
  width,
}: Record<"count" | "inner" | "outer" | "width", number>) {
  const d = petal(inner, outer, width);
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={d} transform={`rotate(${(i * 360) / count} ${CENTRE} ${CENTRE})`} />
      ))}
    </>
  );
}

/**
 * A slowly turning sunburst mandala for hero backdrops (one turn in two minutes). Meant to sit
 * behind content at very low opacity. Stops while off screen and does not turn with reduced motion.
 */
export function SunburstMandala({ opacity = 0.08, className }: SunburstMandalaProps) {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`${styles.wrap} ${className ?? ""}`}
      style={{ opacity }}
      data-active="true"
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 400" className={styles.svg} focusable="false">
        <g fill="currentColor">
          <Ring count={16} inner={84} outer={176} width={22} />
          <Ring count={16} inner={60} outer={120} width={12} />
          <Ring count={32} inner={188} outer={198} width={3} />
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx={CENTRE} cy={CENTRE} r="50" />
          <circle cx={CENTRE} cy={CENTRE} r="188" />
          <circle cx={CENTRE} cy={CENTRE} r="198" opacity="0.6" />
        </g>
        <circle cx={CENTRE} cy={CENTRE} r="14" fill="currentColor" />
      </svg>
    </div>
  );
}
