import type { ElementType, ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Card.module.css";

type CardProps = { children: ReactNode; as?: ElementType; className?: string };

export function Card({ children, as: Tag = "div", className }: CardProps) {
  return <Tag className={cx("card-surface", styles.card, className)}>{children}</Tag>;
}
