"use client";

import type { CSSProperties } from "react";
import { DrawPath } from "@/components/motion/DrawPath";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { LotusMark } from "@/components/ui/ornaments/LotusMark";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "@/components/sections/SectionHeader";
import styles from "./ProcessTimeline.module.css";

type Step = { title: string; text: string };

type ProcessTimelineProps = {
  section: string;
  id: string;
  heading: string;
  steps: Step[];
  variant?: SectionVariant;
};

const WIDTH = 900;
const HEIGHT = 130;

/** A gentle wave across the width; markers sit on it at the centre of each step. */
function waveY(x: number): number {
  return 62 + 30 * Math.sin((x / WIDTH) * Math.PI * 2 - 0.6);
}

function wavePath(): string {
  let d = "";
  for (let x = 0; x <= WIDTH; x += 10) d += `${x === 0 ? "M" : "L"}${x} ${waveY(x).toFixed(1)}`;
  return d;
}

/**
 * Horizontal three-step timeline: large numerals and a lotus marker for each step on a curved
 * dotted path. The gold line draws along the path and the markers pop in one after another when
 * the section comes into view; the step text fades up. On narrow screens the steps stack with a
 * dotted line down the left.
 */
export function ProcessTimeline({
  section,
  id,
  heading,
  steps,
  variant = "sandal",
}: ProcessTimelineProps) {
  const ref = useRevealOnView<HTMLDivElement>();
  if (steps.length === 0) return null;
  const path = wavePath();
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} />
      <div ref={ref} className={styles.timeline} data-state="visible">
        <div className={styles.curve} aria-hidden="true">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className={styles.dots}
            preserveAspectRatio="none"
          >
            <path
              d={path}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="2 9"
              strokeLinecap="round"
            />
          </svg>
          <DrawPath
            paths={[path]}
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            strokeWidth={3}
            seconds={1.6}
            className={styles.line}
          />
          {steps.map((_, index) => {
            const x = ((index + 0.5) / steps.length) * WIDTH;
            return (
              <span
                key={index}
                className={styles.marker}
                style={
                  {
                    left: `${(x / WIDTH) * 100}%`,
                    top: `${(waveY(x) / HEIGHT) * 100}%`,
                    "--i": index,
                  } as CSSProperties
                }
              >
                <LotusMark size={22} />
              </span>
            );
          })}
        </div>
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step} style={{ "--i": index } as CSSProperties}>
              <span className={styles.numeral} aria-hidden="true">
                {index + 1}
              </span>
              <Heading level={3}>{step.title}</Heading>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
