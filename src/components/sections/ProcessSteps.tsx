import type { ReactNode } from "react";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./ProcessSteps.module.css";

export type ProcessStep = { title: string; text: string; image?: ReactNode };

type ProcessStepsProps = {
  id?: string;
  heading: string;
  steps: ProcessStep[];
  subheading?: string;
  ornament?: boolean;
  variant?: SectionVariant;
};

export function ProcessSteps({
  id = "process-heading",
  heading,
  steps,
  subheading,
  ornament,
  variant = "ivory",
}: ProcessStepsProps) {
  if (steps.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id}>
      <SectionHeader id={id} heading={heading} subheading={subheading} ornament={ornament} />
      <ol className={styles.list}>
        {steps.map((step) => (
          <li key={step.title} className={styles.step}>
            {step.image ? <div className={styles.image}>{step.image}</div> : null}
            <Heading level={3}>{step.title}</Heading>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
