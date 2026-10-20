"use client";

import { LotusLine } from "@/components/graphics/LotusLine";
import { useActiveWhenVisible } from "@/components/motion/useInViewState";
import styles from "./Footer.module.css";

/** A large, faint lotus behind the footer that drifts slowly. It pauses while off screen and is still with reduced motion. */
export function FooterWatermark() {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  return (
    <div ref={ref} className={styles.watermark} data-active="true" aria-hidden="true">
      <LotusLine className={styles.lotus} strokeWidth={1.2} />
    </div>
  );
}
