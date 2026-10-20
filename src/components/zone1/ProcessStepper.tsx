"use client";

import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./ProcessStepper.module.css";
import { useScrollProgress } from "@/components/motion/useScrollProgress";

type Step = { title: string; text: string };

type ProcessStepperProps = {
  section: string;
  id: string;
  heading: string;
  steps: Step[];
  variant?: SectionVariant;
};

/**
 * Vertical stepper with a gold progress line on the left that fills as you scroll down the steps.
 * Each step card slides in. With reduced motion the line is simply full.
 */
export function ProcessStepper({
  section,
  id,
  heading,
  steps,
  variant = "sandal",
}: ProcessStepperProps) {
  const listRef = useScrollProgress<HTMLOListElement>();

  if (steps.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section} narrow>
      <SectionHeader id={id} heading={heading} />
      <ol ref={listRef} className={styles.list}>
        <li className={styles.track} aria-hidden="true">
          <span className={styles.fill} />
        </li>
        {steps.map((step, index) => (
          <Reveal key={step.title} as="li" direction="right" distance={32} className={styles.step}>
            <span className={styles.node} aria-hidden="true">
              {index + 1}
            </span>
            <div className={`card-surface ${styles.card}`}>
              <Heading level={3}>{step.title}</Heading>
              <p>{step.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
