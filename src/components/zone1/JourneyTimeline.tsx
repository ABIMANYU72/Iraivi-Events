"use client";

import { LotusMark } from "@/components/ui/ornaments/LotusMark";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./JourneyTimeline.module.css";
import { useScrollProgress } from "@/components/motion/useScrollProgress";

type Step = { title: string; text: string };

type JourneyTimelineProps = {
  /** Section ID from docs/Content.md, for example "z1.about.journey" */
  section: string;
  id: string;
  heading: string;
  steps: Step[];
  variant?: SectionVariant;
};

/**
 * Vertical timeline with a gold line that fills as you scroll. Each node is a small lotus that
 * blooms into place, and the cards slide in from alternating sides (all from one side on narrow
 * screens). With reduced motion the line is full and nothing moves.
 */
export function JourneyTimeline({
  section,
  id,
  heading,
  steps,
  variant = "ivory",
}: JourneyTimelineProps) {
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
          <li
            key={step.title}
            className={styles.step}
            data-side={index % 2 === 0 ? "left" : "right"}
          >
            <Reveal direction="scale" className={styles.node}>
              <LotusMark size={22} />
            </Reveal>
            <Reveal
              direction={index % 2 === 0 ? "left" : "right"}
              distance={40}
              className={styles.cardWrap}
            >
              <div className={`card-surface ${styles.card}`}>
                <Heading level={3}>{step.title}</Heading>
                <p>{step.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
