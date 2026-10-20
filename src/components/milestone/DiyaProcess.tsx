"use client";

import type { CSSProperties, ReactNode } from "react";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { Reveal } from "@/components/motion/Reveal";
import { useScrollProgress } from "@/components/motion/useScrollProgress";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./DiyaProcess.module.css";

export type DiyaStep = { title: string; text: string; image?: ReactNode };

type DiyaProcessProps = {
  /** Section ID from docs/Content.md, for example "z2.home.process" */
  section: string;
  id?: string;
  heading: string;
  subheading?: string;
  steps: DiyaStep[];
  variant?: SectionVariant;
};

/**
 * Three large step cards joined by a dashed gold line. A small diya travels along the line as the
 * page scrolls and each step lights up when the diya reaches it. With reduced motion the line is
 * full, every step is lit and nothing moves.
 */
export function DiyaProcess({
  section,
  id = "process-heading",
  heading,
  subheading,
  steps,
  variant = "sandal",
}: DiyaProcessProps) {
  const listRef = useScrollProgress<HTMLOListElement>((progress, list) => {
    const reach = window.innerHeight * 0.65;
    list.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
      const lit = progress >= 1 || step.getBoundingClientRect().top <= reach;
      step.dataset.lit = String(lit);
    });
  });

  if (steps.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={subheading} ornament />
      <ol ref={listRef} className={styles.list} data-count={steps.length}>
        <li className={styles.track} aria-hidden="true">
          <span className={styles.rail} />
          <span className={styles.fill} />
          <span className={styles.diya}>
            <DiyaGlow size={36} />
          </span>
        </li>
        {steps.map((step, index) => (
          <Reveal
            key={step.title}
            as="li"
            direction="up"
            delay={index * 120}
            className={styles.step}
          >
            <div data-step data-lit="false" style={{ "--i": index } as CSSProperties}>
              <span className={styles.node} aria-hidden="true">
                {index + 1}
              </span>
              <div className={`card-surface ${styles.card}`}>
                {step.image ? <div className={styles.image}>{step.image}</div> : null}
                <Heading level={3}>{step.title}</Heading>
                <p>{step.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
