import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import { Container } from "./Container";
import styles from "./Section.module.css";

export type SectionVariant = "ivory" | "sandal" | "maroon";

type SectionProps = {
  children: ReactNode;
  variant?: SectionVariant;
  id?: string;
  /** id of the heading inside, used as aria-labelledby */
  labelledBy?: string;
  narrow?: boolean;
  className?: string;
};

export function Section({
  children,
  variant = "ivory",
  id,
  labelledBy,
  narrow,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        styles.section,
        styles[variant],
        variant === "maroon" && "theme-on-primary",
        className,
      )}
    >
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}
