"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motionLimits } from "@/config/motion";
import { usePointerEffectsAllowed } from "./useMotionPreferences";

type ParallaxProps = {
  children: ReactNode;
  /**
   * How far the layer moves, from -1 to 1. Positive moves it up the screen faster than the page,
   * negative slower. The distance is capped at 40px.
   */
  speed?: number;
  className?: string;
};

/**
 * Moves a decorative layer a little slower or faster than the page (40px at most). It only runs
 * on a desktop-sized screen with a mouse or trackpad and no reduced-motion setting; everywhere
 * else it is a plain wrapper and nothing extra is downloaded.
 *
 * Where it runs, the `motion` library is loaded on demand and ties a transform animation to the
 * element's scroll position (using the browser's scroll timeline when it has one).
 */
export function Parallax({ children, speed = 0.5, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerEffectsAllowed();

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;
    const reach = Math.max(-1, Math.min(1, speed)) * motionLimits.parallaxMaxPx;
    let cancelled = false;
    let stop: (() => void) | undefined;

    import("motion").then(({ animate, scroll }) => {
      if (cancelled) return;
      const animation = animate(
        element,
        { transform: [`translate3d(0, ${reach}px, 0)`, `translate3d(0, ${-reach}px, 0)`] },
        { ease: "linear" },
      );
      stop = scroll(animation, { target: element, offset: ["start end", "end start"] });
    });

    return () => {
      cancelled = true;
      stop?.();
      element.style.transform = "";
    };
  }, [enabled, speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
