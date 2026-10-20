"use client";

import { useEffect, useRef } from "react";
import { duration } from "@/config/motion";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";
import { prefersReducedMotion } from "./motionPreferences";

type CounterProps = {
  /** The final number, for example 250 */
  to: number;
  /** Text after the number, for example "+" or "%" */
  suffix?: string;
  prefix?: string;
  /** Count-up time in seconds (default 1.4) */
  seconds?: number;
  className?: string;
};

/**
 * A number that counts up once when it scrolls into view. The server renders the final value,
 * screen readers always read the final value, and with reduced motion it simply stays put.
 * The `motion` library is loaded only at the moment the count starts, so it costs nothing on
 * first load.
 */
export function Counter({ to, suffix = "", prefix = "", seconds = 1.4, className }: CounterProps) {
  const visual = useRef<HTMLSpanElement>(null);
  const final = `${prefix}${to.toLocaleString("en-IN")}${suffix}`;

  useEffect(() => {
    const element = visual.current;
    if (!element || typeof IntersectionObserver === "undefined" || prefersReducedMotion()) return;
    if (element.getBoundingClientRect().top <= window.innerHeight * 0.92) return;

    const write = (value: number) => {
      element.textContent = `${prefix}${Math.round(value).toLocaleString("en-IN")}${suffix}`;
    };
    write(0);
    let cancelled = false;
    let stop: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import("motion").then(({ animate }) => {
          if (cancelled) return;
          const controls = animate(0, to, {
            duration: Math.max(seconds, duration.slow),
            ease: "easeOut",
            onUpdate: write,
            onComplete: () => write(to),
          });
          stop = () => controls.stop();
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
      stop?.();
      element.textContent = final;
    };
  }, [to, suffix, prefix, seconds, final]);

  return (
    <span className={className}>
      <span ref={visual} aria-hidden="true">
        {final}
      </span>
      <VisuallyHidden>{final}</VisuallyHidden>
    </span>
  );
}
