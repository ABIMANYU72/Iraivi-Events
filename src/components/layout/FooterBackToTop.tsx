"use client";

import { ArrowUp } from "lucide-react";
import styles from "./Footer.module.css";

/** A pill button in the footer's bottom row. It scrolls smoothly, or jumps with reduced motion. */
export function FooterBackToTop({ label }: { label: string }) {
  function toTop() {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }
  return (
    <button type="button" className={`btn-shine ${styles.toTop}`} onClick={toTop}>
      {label}
      <ArrowUp aria-hidden="true" size={16} />
    </button>
  );
}
