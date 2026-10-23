"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/components/motion/motionPreferences";
import styles from "./BackToTop.module.css";

const SHOW_AFTER = 800;

/** Small round gold button that appears after 800px of scrolling and returns to the top of the page. */
export function BackToTop({ label }: { label: string }) {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = ref.current;
    if (!button) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const show = window.scrollY > SHOW_AFTER;
      button.dataset.state = show ? "shown" : "hidden";
      button.toggleAttribute("inert", !show);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function goTop() {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    // Keyboard users land back at the start of the page
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }

  return (
    <button
      ref={ref}
      data-print="hide"
      type="button"
      className={`btn-shine ${styles.button}`}
      style={{ "--shine-delay": "200ms" } as CSSProperties}
      data-state="hidden"
      aria-label={label}
      title={label}
      onClick={goTop}
      inert
    >
      <ArrowUp aria-hidden="true" size={22} />
    </button>
  );
}
