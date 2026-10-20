"use client";

import { Fragment, type CSSProperties } from "react";
import headingStyles from "@/components/ui/Heading.module.css";
import { motionLimits } from "@/config/motion";
import { cx } from "@/lib/utils";
import styles from "./SplitHeading.module.css";
import { useRevealOnView } from "./useInViewState";

type SplitHeadingProps = {
  /** The heading text. Up to 12 words animate word by word; longer text just fades. */
  children: string;
  level: 1 | 2 | 3;
  id?: string;
  /** Visual size when it should differ from the level */
  size?: 1 | 2 | 3;
  align?: "start" | "center";
  /**
   * Page title mode: the words rise into place when the page loads (transform only, the text is
   * painted from the start, so the largest-text paint is never delayed).
   */
  animateOnLoad?: boolean;
  className?: string;
};

/**
 * A heading whose words rise in one after another. The words stay in normal reading order in the
 * DOM, so assistive technology reads it as an ordinary heading. On small screens, with reduced
 * motion, or past 12 words, it is a plain fade (or nothing at all).
 */
export function SplitHeading({
  children,
  level,
  id,
  size,
  align = "start",
  animateOnLoad = false,
  className,
}: SplitHeadingProps) {
  const ref = useRevealOnView<HTMLHeadingElement>();
  const Tag = `h${level}` as const;
  const words = children.split(/\s+/).filter(Boolean);
  const split = words.length <= motionLimits.splitHeadingMaxWords;
  const visual = size ?? level;

  return (
    <Tag
      ref={ref}
      id={id}
      className={cx(
        headingStyles[`size${visual}`],
        align === "center" && headingStyles.center,
        styles.split,
        className,
      )}
      data-state="visible"
      data-split={split ? "words" : "fade"}
      data-load={animateOnLoad && split ? "true" : undefined}
    >
      {split
        ? words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span className={styles.word} style={{ "--word-index": index } as CSSProperties}>
                {word}
              </span>
              {index < words.length - 1 ? " " : null}
            </Fragment>
          ))
        : children}
    </Tag>
  );
}
