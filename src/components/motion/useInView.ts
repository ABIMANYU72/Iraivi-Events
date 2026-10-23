"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Calls `onChange(node, inView)` whenever an element matching `selector` enters or leaves the
 * window (one IntersectionObserver for all of them). Returns the cleanup. Where there is no
 * IntersectionObserver, everything counts as in view.
 */
export function observeInView(
  selector: string,
  onChange: (node: HTMLElement, inView: boolean) => void,
  options: IntersectionObserverInit = {},
): () => void {
  if (typeof IntersectionObserver === "undefined") return () => undefined;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) onChange(entry.target as HTMLElement, entry.isIntersecting);
  }, options);
  document.querySelectorAll<HTMLElement>(selector).forEach((node) => observer.observe(node));
  return () => observer.disconnect();
}

/**
 * True while the element is on screen. It starts as false and is set by the observer, so a loop
 * that depends on it begins only once the element is really in view.
 */
export function useInView<T extends HTMLElement>(
  options: IntersectionObserverInit = { threshold: 0.2 },
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const { root = null, rootMargin, threshold } = options;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { root, rootMargin, threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [root, rootMargin, threshold]);

  return [ref, inView];
}
