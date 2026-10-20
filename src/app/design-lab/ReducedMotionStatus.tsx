"use client";

import { useReducedMotion } from "@/components/motion";
import styles from "./lab.module.css";

/** Tells the reviewer which motion mode their browser is in, so they know what to expect. */
export function ReducedMotionStatus() {
  const reduced = useReducedMotion();
  return (
    <p className={styles.status} role="status">
      Motion: {reduced ? "reduced (loops, parallax and springs are off)" : "full"}
    </p>
  );
}
