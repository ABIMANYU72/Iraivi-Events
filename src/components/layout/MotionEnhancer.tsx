"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { observeInView } from "@/components/motion/useInView";
import { usePointerEffectsAllowed } from "@/components/motion/useMotionPreferences";
import { motionLimits } from "@/config/motion";

/**
 * Two small page-wide behaviours that do not belong to any one component:
 * 1. The glow sweep on buttons runs in CSS on its own; this only pauses it (class
 *    `btn-shine-paused`) for buttons that are scrolled out of view, so off-screen buttons do not animate.
 * 2. Card tilt: while the mouse is over a `.card-surface`, it tilts toward the pointer (6 degrees
 *    at most) through two CSS variables. One listener on the document serves every card, and it
 *    only exists on desktop with a mouse and no reduced-motion setting.
 * Renders nothing.
 */
export function MotionEnhancer() {
  const pathname = usePathname();
  const pointerEffects = usePointerEffectsAllowed();

  // Glow sweep: buttons that are off screen stop animating (.btn-shine-paused). Look again after each
  // navigation, because the page content is new.
  useEffect(
    () =>
      observeInView(".btn-shine", (node, inView) => {
        node.classList.toggle("btn-shine-paused", !inView);
      }),
    [pathname],
  );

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
