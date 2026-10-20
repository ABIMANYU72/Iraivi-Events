"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { usePointerEffectsAllowed } from "@/components/motion/useMotionPreferences";
import { motionLimits } from "@/config/motion";

/**
 * Two small page-wide behaviours that do not belong to any one component:
 * 1. The light sweep on primary buttons: each `[data-sweep]` button is marked `data-swept` the
 *    first time it scrolls into view, which starts its one-time CSS animation.
 * 2. Card tilt: while the mouse is over a `.card-surface`, it tilts toward the pointer (6 degrees
 *    at most) through two CSS variables. One listener on the document serves every card, and it
 *    only exists on desktop with a mouse and no reduced-motion setting.
 * Renders nothing.
 */
export function MotionEnhancer() {
  const pathname = usePathname();
  const pointerEffects = usePointerEffectsAllowed();

  // Light sweep: look again after each navigation, because the page content is new
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.swept = "true";
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll<HTMLElement>("[data-sweep]:not([data-swept])").forEach((node) => {
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, [pathname]);

  // Card tilt
  useEffect(() => {
    if (!pointerEffects) return;
    let current: HTMLElement | null = null;
    const reset = (card: HTMLElement | null) => {
      card?.style.removeProperty("--tilt-x");
      card?.style.removeProperty("--tilt-y");
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target instanceof Element ? event.target : null;
      const card = target?.closest<HTMLElement>(".card-surface") ?? null;
      if (card !== current) {
        reset(current);
        current = card;
      }
      if (!card) return;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      const limit = motionLimits.tiltMaxDeg;
      card.style.setProperty("--tilt-x", `${(-y * 2 * limit).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(x * 2 * limit).toFixed(2)}deg`);
    };
    const onLeave = () => {
      reset(current);
      current = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      reset(current);
    };
  }, [pointerEffects]);

  return null;
}
