"use client";

import { useSyncExternalStore } from "react";
import { motionQueries } from "@/config/motion";
import { allowsPointerEffects, prefersReducedMotion } from "./motionPreferences";

const WATCHED = [motionQueries.reducedMotion, motionQueries.finePointer, motionQueries.desktop];

function subscribe(onChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {};
  const lists = WATCHED.map((query) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener("change", onChange));
  return () => lists.forEach((list) => list.removeEventListener("change", onChange));
}

/** Parallax and tilt may run: desktop, mouse or trackpad, and no reduced-motion setting. */
export function usePointerEffectsAllowed(): boolean {
  return useSyncExternalStore(subscribe, allowsPointerEffects, () => false);
}

/** The visitor asked for less motion. Follows changes to the setting while the page is open. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => false);
}
