"use client";

import { useEffect, useRef, type RefObject } from "react";
import { prefersReducedMotion } from "./motionPreferences";

/**
 * Writes a `--progress` custom property (0 to 1) on the element: how far down the element the
 * reader has scrolled, measured to a point 65% of the way down the screen. CSS then scales a gold
 * line with it. With reduced motion the property is simply 1, so the line is full.
 *
 * `onProgress` is called with the same number (and the element) each time it changes, for parts
 * that also need to light things up when a point on the line is reached.
 */
export function useScrollProgress<T extends HTMLElement>(
  onProgress?: (progress: number, element: T) => void,
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const callback = useRef(onProgress);

  useEffect(() => {
    callback.current = onProgress;
  });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (prefersReducedMotion()) {
      element.style.setProperty("--progress", "1");
      callback.current?.(1, element);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const reach = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (reach - box.top) / box.height));
      element.style.setProperty("--progress", progress.toFixed(3));
      callback.current?.(progress, element);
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
