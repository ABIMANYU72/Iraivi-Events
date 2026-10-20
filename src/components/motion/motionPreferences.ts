import { motionQueries } from "@/config/motion";

/** True when the visitor has asked for less motion. Always false on the server. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia(motionQueries.reducedMotion).matches;
}

/** True on a desktop-sized screen with a mouse or trackpad, where parallax and tilt are allowed. */
export function allowsPointerEffects(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  if (prefersReducedMotion()) return false;
  return (
    window.matchMedia(motionQueries.finePointer).matches &&
    window.matchMedia(motionQueries.desktop).matches
  );
}
