"use client";

import type { CSSProperties } from "react";
import { RingsInterlock } from "@/components/graphics/RingsInterlock";
import { useScrollProgress } from "@/components/motion/useScrollProgress";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./WeddingProcess.module.css";

type WeddingProcessProps = {
  /** Section ID from docs/Content.md, for example "z3.home.process" */
  section: string;
  id?: string;
  heading: string;
  steps: Array<{ title: string; text: string }>;
  variant?: SectionVariant;
};

/** The winding line through the four circle centres (the drawing's own coordinates, 1000 by 120) */
const WINDING = "M125 36C250 36 250 84 375 84S500 36 625 36S750 84 875 84";

/**
 * Four numbered teal circles on a winding line, with the step text beneath each. The line draws as you
 * scroll and each circle pops (with a small bounce) when the line reaches it; on phones the circles
 * zig-zag down the page. A pair of rings closes the line. With reduced motion the line is drawn and
 * every circle is already in place.
 */
export function WeddingProcess({
  section,
  id = "process-heading",
  heading,
  steps,
  variant = "sandal",
}: WeddingProcessProps) {
  const ref = useScrollProgress<HTMLDivElement>((progress, wrap) => {
    const count = steps.length;
    wrap.querySelectorAll<HTMLElement>("[data-step]").forEach((step, index) => {
      step.dataset.lit = String(progress >= (index + 0.4) / (count + 0.4) || progress >= 1);
    });
  });
  if (steps.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader divider="sprig" id={id} heading={heading} />
      <div ref={ref} className={styles.wrap}>
        <svg
          className={styles.line}
          viewBox="0 0 1000 120"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d={WINDING} className={styles.rail} />
          <path d={WINDING} pathLength={1} className={styles.draw} />
        </svg>
        <ol className={styles.list} data-count={steps.length}>
          {steps.map((step, index) => (
            <li
              key={step.title}
              className={styles.step}
              data-step
              data-lit="true"
              style={{ "--i": index } as CSSProperties}
            >
              <span className={styles.circle} aria-hidden="true">
                {index + 1}
              </span>
              <Heading level={3}>{step.title}</Heading>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.end} aria-hidden="true">
        <RingsInterlock size={96} />
      </div>
    </Section>
  );
}
