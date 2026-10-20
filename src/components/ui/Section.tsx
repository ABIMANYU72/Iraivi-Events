import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import { Container } from "./Container";
import styles from "./Section.module.css";

/** "secondary" is the contrast band: deep teal in Zone 3, maroon elsewhere */
export type SectionVariant = "ivory" | "sandal" | "maroon" | "secondary";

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
        (variant === "maroon" || variant === "secondary") && "theme-on-primary",
        className,
      )}
    >
      <Container narrow={narrow}>{children}</Container>
    </section>
  );
}
