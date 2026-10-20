import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Heading.module.css";

type HeadingProps = {
  level: 1 | 2 | 3 | 4;
  children: ReactNode;
  id?: string;
  /** Visual size, when it should differ from the semantic level */
  size?: 1 | 2 | 3;
  align?: "start" | "center";
  className?: string;
};

export function Heading({ level, children, id, size, align = "start", className }: HeadingProps) {
  const Tag = `h${level}` as const;
  const visual = size ?? (Math.min(level, 3) as 1 | 2 | 3);
  return (
    <Tag
      id={id}
      className={cx(styles[`size${visual}`], align === "center" && styles.center, className)}
    >
      {children}
    </Tag>
  );
}
