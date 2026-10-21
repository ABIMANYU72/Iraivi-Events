"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Navbar.module.css";

const SHRINK_AFTER = 40;

/**
 * The sticky header frame. It always occupies the full 72px, so when the bar "shrinks" to 56px
 * after 40px of scrolling nothing below it moves: only the background (a scale) and the bar's
 * contents (a translate) change, and both are transforms. The state is a data attribute, so a
 * scroll never re-renders anything. `wide` marks a bar with the extra Back button, which switches to
 * the hamburger at a wider breakpoint.
 */
export function HeaderShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      header.dataset.scrolled = String(window.scrollY > SHRINK_AFTER);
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

  return (
    <header
      ref={ref}
      className={styles.header}
      data-scrolled="false"
      data-wide={wide ? "true" : "false"}
      data-print="hide"
    >
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.bar}>{children}</div>
    </header>
  );
}
