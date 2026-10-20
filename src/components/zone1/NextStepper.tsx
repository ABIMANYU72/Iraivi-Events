"use client";

import { useEffect, useRef } from "react";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { Heading } from "@/components/ui/Heading";
import styles from "./NextStepper.module.css";

type NextStepperProps = {
  /** Section ID from docs/Content.md, for example "z1.contact.form" */
  section: string;
  id: string;
  heading: string;
  /** Steps as written in the content file (Zone 1 steps carry their own numbers) */
  steps: string[];
  /** Zone 2: show the step number inside each node, and a small diya at the end of the line */
  numbered?: boolean;
  /** Zone 2 ends the line with a diya; Zone 3 leaves it out and uses teal circles */
  lamp?: boolean;
  tone?: "gold" | "teal";
};

const FIELDS =
  'input:not([type="hidden"]):not([type="checkbox"]):not([tabindex="-1"]), select, textarea';

/**
 * "What happens next" as a vertical stepper: a line with a node for each step. As the visitor
 * fills in the enquiry form beside it, the gold line fills and the nodes light up, as a small
 * progress hint. It only reads the form; it never changes it.
 */
export function NextStepper({
  section,
  id,
  heading,
  steps,
  numbered = false,
  lamp = true,
  tone = "gold",
}: NextStepperProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const panel = ref.current;
    const form = panel?.closest("section")?.querySelector("form");
    if (!panel || !form) return;

    const update = () => {
      const fields = Array.from(form.querySelectorAll<HTMLInputElement>(FIELDS));
      if (fields.length === 0) return;
      const filled = fields.filter((field) => field.value.trim() !== "").length;
      panel.style.setProperty("--filled", (filled / fields.length).toFixed(3));
      panel.dataset.stage = String(
        Math.min(steps.length, Math.ceil((filled / fields.length) * steps.length)),
      );
    };
    update();
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("reset", () => requestAnimationFrame(update));
    return () => {
      form.removeEventListener("input", update);
      form.removeEventListener("change", update);
    };
  }, [steps.length]);

  if (steps.length === 0) return null;
  return (
    <aside
      ref={ref}
      className={`card-surface ${styles.panel}`}
      aria-labelledby={id}
      data-section={section}
      data-stage="0"
      data-numbered={numbered}
      data-tone={tone}
    >
      <Heading level={3} id={id}>
        {heading}
      </Heading>
      <ol className={styles.list}>
        <li className={styles.track} aria-hidden="true">
          <span className={styles.fill} />
        </li>
        {steps.map((step, index) => (
          <li key={step} className={styles.step} data-index={index + 1}>
            <span className={styles.node} aria-hidden="true">
              {numbered ? index + 1 : null}
            </span>
            {numbered && lamp && index === steps.length - 1 ? (
              <span className={styles.lamp} aria-hidden="true">
                <DiyaGlow size={34} />
              </span>
            ) : null}
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </aside>
  );
}
