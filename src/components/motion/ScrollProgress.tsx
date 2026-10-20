"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollProgress.module.css";
import { prefersReducedMotion } from "./motionPreferences";

/**
 * A thin gold bar at the top of the page that fills as you read. Browsers with scroll-driven
 * animations do it in CSS alone; the others (and people with reduced motion, who get no CSS
 * animation) use a passive scroll listener. Decorative: the page position already says the same.
 */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    const cssDriven =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline: scroll()") &&
      !prefersReducedMotion();
    if (cssDriven) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const scrollable = root.scrollHeight - root.clientHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, root.scrollTop / scrollable)) : 0;
      element.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={bar}
      className={styles.bar}
      aria-hidden="true"
      data-section="scroll-progress"
      data-print="hide"
    />
  );
}
