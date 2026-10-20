import type { ElementType, ReactNode } from "react";
import { cx } from "@/lib/utils";
import styles from "./Container.module.css";

type ContainerProps = {
  children: ReactNode;
  as?: ElementType;
  narrow?: boolean;
  className?: string;
};

export function Container({ children, as: Tag = "div", narrow, className }: ContainerProps) {
  return <Tag className={cx(styles.container, narrow && styles.narrow, className)}>{children}</Tag>;
}
