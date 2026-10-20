import type { ReactNode } from "react";
import styles from "./lab.module.css";

type LabItemProps = {
  /** Component name shown under the demo; also the `data-lab-item` hook for tests */
  name: string;
  children: ReactNode;
  /** Span the full row */
  wide?: boolean;
  /** Background of the stage. "dark" is for pieces made to sit on maroon or teal. */
  tone?: "light" | "sandal" | "dark";
  /** A short note about what to look for */
  note?: string;
};

/** One specimen on the design lab: the component on a stage, with its name underneath. */
export function LabItem({ name, children, wide = false, tone = "light", note }: LabItemProps) {
  return (
    <figure className={styles.item} data-lab-item={name} data-wide={wide}>
      <div className={styles.stage} data-tone={tone}>
        {children}
      </div>
      <figcaption className={styles.caption}>
        <code>{name}</code>
        {note ? <span>{note}</span> : null}
      </figcaption>
    </figure>
  );
}

type LabSectionProps = {
  id: string;
  title: string;
  intro?: string;
  /** Applied as data-zone so the section previews that zone's tokens */
  zone?: "main" | "milestone" | "weddings";
  children: ReactNode;
};

export function LabSection({ id, title, intro, zone = "main", children }: LabSectionProps) {
  return (
    <section id={id} className={styles.section} data-zone={zone} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {intro ? <p className={styles.intro}>{intro}</p> : null}
      <div className={styles.grid}>{children}</div>
    </section>
  );
}
