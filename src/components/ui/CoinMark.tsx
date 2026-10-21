"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./CoinMark.module.css";

/**
 * A two-faced coin for the Zone 1 logo. The motion is a pure CSS keyframe loop (see the CSS file);
 * the only script is a tiny observer that sets `data-paused` while the tab is hidden or the coin
 * is off screen, which pauses the animation.
 */
export function CoinMark() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = true;
    const apply = () => {
      el.dataset.paused = String(!visible || document.hidden);
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      apply();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", apply);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", apply);
    };
  }, []);

  return (
    <span ref={ref} className={styles.coin} data-paused="false">
      <span className={styles.shadow} />
      <span className={styles.spinner}>
        <Image
          src="/images/logos/Milestone_Wedding_Logo.webp"
          alt="Iraivi Events milestone wedding logo"
          width={96}
          height={96}
          sizes="48px"
          priority
          className={`${styles.face} ${styles.front}`}
        />
        <Image
          src="/images/logos/Wedding_Logo.webp"
          alt="Iraivi Events wedding logo"
          width={96}
          height={96}
          sizes="48px"
          className={`${styles.face} ${styles.back}`}
        />
      </span>
      <span className={styles.sheen} />
    </span>
  );
}
