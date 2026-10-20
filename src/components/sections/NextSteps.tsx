import { Heading } from "@/components/ui/Heading";
import styles from "./NextSteps.module.css";

type NextStepsProps = {
  /** Section ID from docs/Content.md, for example "z3.contact.next" */
  section: string;
  id: string;
  heading: string;
  steps: string[];
  /** Number the steps. Leave off when the wording already carries its own numbers. */
  numbered?: boolean;
};

/** "What happens next": the short list that sits beside an enquiry form. */
export function NextSteps({ section, id, heading, steps, numbered = false }: NextStepsProps) {
  if (steps.length === 0) return null;
  return (
    <aside className={`card-surface ${styles.panel}`} aria-labelledby={id} data-section={section}>
      <Heading level={3} id={id}>
        {heading}
      </Heading>
      <ol className={styles.list} data-numbered={numbered}>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </aside>
  );
}
