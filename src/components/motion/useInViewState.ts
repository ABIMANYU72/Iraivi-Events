"use client";

import { useEffect, useRef, type RefObject } from "react";
import { prefersReducedMotion } from "./motionPreferences";

type RevealOptions = {
  /** Play the reveal as soon as the element mounts, even when it is already on screen */
  immediate?: boolean;
  /** Shrinks the viewport so the reveal starts a little after the element enters */
  rootMargin?: string;
};

/**
 * Reveal-on-scroll without hiding content by default.
 *
 * The server renders the element with data-state="visible", so people without JavaScript, search
 * engines and print all see it. After hydration, an element that is still below the fold is set
 * to "hidden" and switched to "shown" when it scrolls into view. Elements already on screen are
 * left alone, so nothing flashes. With reduced motion nothing is ever hidden.
 *
 * The state lives in a data attribute rather than React state, so a reveal never re-renders.
 */
export function useRevealOnView<T extends HTMLElement | SVGElement>(
  options: RevealOptions = {},
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const { rootMargin = "0px 0px -8% 0px", immediate = false } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined" || prefersReducedMotion()) return;
    if (immediate) {
      // Hide, wait two frames so the hidden state is painted, then play
      element.dataset.state = "hidden";
      let second = 0;
      const first = requestAnimationFrame(() => {
        second = requestAnimationFrame(() => {
          element.dataset.state = "shown";
        });
      });
      return () => {
        cancelAnimationFrame(first);
        cancelAnimationFrame(second);
      };
    }
    if (element.getBoundingClientRect().top <= window.innerHeight * 0.92) return;

    element.dataset.state = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.dataset.state = "shown";
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, immediate]);

  return ref;
}

/**
 * Marks an element data-active="true" only while it is on screen. Looping animations read it
 * (`[data-active="false"] { animation-play-state: paused }`), so off-screen loops cost nothing.
 */
export function useActiveWhenVisible<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) element.dataset.active = String(entry.isIntersecting);
      },
      { rootMargin: "80px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
