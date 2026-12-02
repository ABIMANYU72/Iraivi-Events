import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./StepRow.module.css";

type StepRowProps = {
  /** Section ID from docs/Content.md, for example "z1.about.process" */
  section: string;
  id: string;
  heading: string;
  steps: Array<{ title: string; text: string }>;
  variant?: SectionVariant;
};

/** Numbered steps joined by a gold line: side by side on wide screens, stacked on phones. */
export function StepRow({ section, id, heading, steps, variant = "ivory" }: StepRowProps) {
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} />
      <ol className={styles.list}>
        {steps.map((step, index) => (
          <Reveal as="li" key={step.title} delay={index * 110} className={styles.step}>
            <span className={styles.node} aria-hidden="true">
              {index + 1}
            </span>
            <div className={styles.body}>
              <Heading level={3} size={3}>
                {step.title}
              </Heading>
              <p>{step.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
