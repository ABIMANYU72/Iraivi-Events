"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Reveal.module.css";
import { useRevealOnView } from "./useInViewState";

export type RevealDirection = "up" | "left" | "right" | "scale" | "flip" | "tilt";

type RevealProps = {
  children: ReactNode;
  /** Wait this many milliseconds before the reveal starts */
  delay?: number;
  /** Where the content comes from. "scale" grows it slightly instead of moving it. */
  direction?: RevealDirection;
  /** Travel distance in pixels (default 24, the --reveal-distance token) */
  distance?: number;
  /** Element to render, for example "li" inside a list */
  as?: ElementType;
  className?: string;
};

/** Fades and slides its children in once, the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance,
  as: Tag = "div",
  className,
}: RevealProps) {
  const ref = useRevealOnView<HTMLElement>();
  const style = {
    "--reveal-delay": `${delay}ms`,
    ...(distance === undefined ? {} : { "--reveal-distance": `${distance}px` }),
  } as CSSProperties;

  return (
    <Tag
      ref={ref}
      className={cx(styles.reveal, className)}
      data-state="visible"
      data-direction={direction}
      style={style}
    >
      {children}
    </Tag>
  );
}
