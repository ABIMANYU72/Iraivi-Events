"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./CoinMark.module.css";

type CoinMarkProps = {
  /** "footer" is the large coin (88px phone, 112px desktop); the bar size is the default */
  size?: "bar" | "footer";
  /** Also pause while the pointer is over, or keyboard focus is in, the link around the coin */
  pauseOnInteract?: boolean;
};

/**
 * A two-faced coin for the Zone 1 logo. The motion is a pure CSS keyframe loop (see the CSS file);
 * the only script is a small observer that sets `data-paused` while the tab is hidden, the coin is
 * off screen, or (when asked) the pointer or focus is on the link around it.
 */
export function CoinMark({ size = "bar", pauseOnInteract = false }: CoinMarkProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const footer = size === "footer";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = true;
    let interacting = false;
    const apply = () => {
      el.dataset.paused = String(!visible || interacting || document.hidden);
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      apply();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", apply);

    const host = pauseOnInteract ? el.closest("a") : null;
    const on = () => {
      interacting = true;
      apply();
    };
    const off = () => {
      interacting = false;
      apply();
    };
    const events: [string, () => void][] = [
      ["mouseenter", on],
      ["mouseleave", off],
      ["focusin", on],
      ["focusout", off],
    ];
    if (host) for (const [name, handler] of events) host.addEventListener(name, handler);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", apply);
      if (host) for (const [name, handler] of events) host.removeEventListener(name, handler);
    };
  }, [pauseOnInteract]);

  return (
    <span ref={ref} className={`${styles.coin} ${footer ? styles.footer : ""}`} data-paused="false">
      <span className={styles.shadow} />
      <span className={styles.spinner}>
        <Image
          src="/images/logos/Milestone_Wedding_Logo.webp"
          alt="Iraivi Events milestone wedding logo"
          width={256}
          height={256}
          sizes={footer ? "(min-width: 48rem) 112px, 88px" : "48px"}
          priority={!footer}
          className={`${styles.face} ${styles.front}`}
        />
        <Image
          src="/images/logos/Wedding_Logo.webp"
          alt="Iraivi Events wedding logo"
          width={256}
          height={256}
          sizes={footer ? "(min-width: 48rem) 112px, 88px" : "48px"}
          className={`${styles.face} ${styles.back}`}
        />
      </span>
      <span className={styles.sheen} />
    </span>
  );
}
