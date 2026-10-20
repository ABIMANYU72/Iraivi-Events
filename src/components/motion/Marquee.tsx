"use client";

import { Children, type ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Marquee.module.css";
import { useActiveWhenVisible } from "./useInViewState";

type MarqueeProps = {
  /** One child per slide, for example a photo with its caption */
  children: ReactNode;
  /** Seconds for one full loop (default 40) */
  seconds?: number;
  direction?: "left" | "right";
  /** Accessible name for the list */
  label: string;
  className?: string;
};

/**
 * An endless horizontal ribbon, done with CSS only. The real list stays in the page for screen
 * readers and keyboard users; the second copy that makes the loop seamless is hidden from both.
 * The ribbon pauses on hover and focus and while it is off screen. With reduced motion it does
 * not move at all and the items wrap into an ordinary list.
 */
export function Marquee({
  children,
  seconds = 40,
  direction = "left",
  label,
  className,
}: MarqueeProps) {
  const ref = useActiveWhenVisible<HTMLDivElement>();
  const items = Children.toArray(children);
  if (items.length === 0) return null;

  return (
    <div
      ref={ref}
      className={cx(styles.marquee, className)}
      data-direction={direction}
      data-active="true"
      style={{ "--marquee-duration": `${seconds}s` } as React.CSSProperties}
    >
      <div className={styles.lane}>
        <ul className={styles.group} aria-label={label}>
          {items.map((item, index) => (
            <li key={index} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>
        <ul className={cx(styles.group, styles.copy)} aria-hidden="true" inert>
          {items.map((item, index) => (
            <li key={index} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
