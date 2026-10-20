import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { LotusMark } from "@/components/ui/ornaments/LotusMark";
import styles from "./ComparePanel.module.css";

type ComparePanelProps = {
  /** Section ID from docs/Content.md, for example "z1.services.compare" */
  section: string;
  id: string;
  heading: string;
  left: string;
  right: string;
  footnote?: string;
  variant?: SectionVariant;
};

/**
 * A split decision panel: two short answers either side of a gold divider that grows from the
 * centre, with a small lotus in the middle. Each side fades in from its own edge.
 */
export function ComparePanel({
  section,
  id,
  heading,
  left,
  right,
  footnote,
  variant = "ivory",
}: ComparePanelProps) {
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} />
      <div className={styles.panel}>
        <Reveal direction="left" distance={40} className={`card-surface ${styles.side}`}>
          <p>{left}</p>
        </Reveal>
        <Reveal direction="scale" className={styles.divider}>
          <span className={styles.line} aria-hidden="true" />
          <span className={styles.mark} aria-hidden="true">
            <LotusMark size={30} />
          </span>
          <span className={styles.line} aria-hidden="true" />
        </Reveal>
        <Reveal direction="right" distance={40} className={`card-surface ${styles.side}`}>
          <p>{right}</p>
        </Reveal>
      </div>
      {footnote ? <p className={styles.footnote}>{footnote}</p> : null}
    </Section>
  );
}
