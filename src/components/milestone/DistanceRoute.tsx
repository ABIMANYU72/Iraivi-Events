"use client";

import { Building2, Landmark, MessageCircle } from "lucide-react";
import { DrawPath } from "@/components/motion/DrawPath";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./DistanceRoute.module.css";

/** The route in the drawing's own coordinates (viewBox 0 0 480 240) */
const ROUTE = "M44 178C120 40 210 40 240 120S370 200 436 70";

type DistanceRouteProps = {
  /** Section ID from docs/Content.md, for example "z2.home.distance" */
  section: string;
  id: string;
  heading: string;
  text: string;
  steps: string[];
  action: { label: string; href: string; variant?: ButtonVariant };
  variant?: SectionVariant;
};

/**
 * "Planning from another city?": the text and three small steps on the left, and on the right an
 * abstract route from a far city to the temple town, with a phone in the middle. The route draws
 * itself, a dot travels along it once, and the button gives one soft pulse. The picture is
 * decorative.
 */
export function DistanceRoute({
  section,
  id,
  heading,
  text,
  steps,
  action,
  variant = "ivory",
}: DistanceRouteProps) {
  const ref = useRevealOnView<HTMLDivElement>();
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <div ref={ref} className={styles.grid} data-state="visible">
        <div className={styles.text}>
          <SectionHeader id={id} heading={heading} ornament align="start" />
          <p>{text}</p>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step}>
                <span className={styles.number} aria-hidden="true">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className={styles.action}>
            <Button href={action.href} variant={action.variant ?? "whatsapp"}>
              {action.label}
            </Button>
          </div>
        </div>
        <div className={styles.art} aria-hidden="true">
          <DrawPath
            paths={[ROUTE]}
            viewBox="0 0 480 240"
            strokeWidth={3}
            seconds={1.8}
            className={styles.route}
          >
            <circle r="6" className={styles.dot} style={{ offsetPath: `path("${ROUTE}")` }} />
          </DrawPath>
          <span className={styles.stop} data-stop="from">
            <Building2 size={26} />
          </span>
          <span className={styles.stop} data-stop="middle">
            <MessageCircle size={26} />
          </span>
          <span className={styles.stop} data-stop="to">
            <Landmark size={26} />
          </span>
        </div>
      </div>
    </Section>
  );
}
