"use client";

import { useEffect, useRef, type RefObject } from "react";
import { prefersReducedMotion } from "@/components/motion/motionPreferences";

/**
 * Writes a `--progress` custom property (0 to 1) on the element: how far down the element the
 * reader has scrolled, measured to a point 65% of the way down the screen. CSS then scales a gold
 * line with it. With reduced motion the property is simply 1, so the line is full.
 */
export function useScrollProgress<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (prefersReducedMotion()) {
      element.style.setProperty("--progress", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const reach = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (reach - box.top) / box.height));
      element.style.setProperty("--progress", progress.toFixed(3));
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

  return ref;
}
