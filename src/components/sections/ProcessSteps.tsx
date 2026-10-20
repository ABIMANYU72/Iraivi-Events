import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./ProcessSteps.module.css";

export type ProcessStep = { title: string; text: string };

type ProcessStepsProps = {
  id?: string;
  heading: string;
  steps: ProcessStep[];
  variant?: SectionVariant;
};

export function ProcessSteps({
  id = "process-heading",
  heading,
  steps,
  variant = "ivory",
}: ProcessStepsProps) {
  if (steps.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id}>
      <SectionHeader id={id} heading={heading} />
      <ol className={styles.list}>
        {steps.map((step) => (
          <li key={step.title} className={styles.step}>
            <Heading level={3}>{step.title}</Heading>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
