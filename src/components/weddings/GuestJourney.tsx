"use client";

import { BedDouble, Hand, HandHeart, Route, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { useScrollProgress } from "@/components/motion/useScrollProgress";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import styles from "./GuestJourney.module.css";

/** Welcome, Rooms, Directions, Meals, Farewell */
const ICONS: LucideIcon[] = [HandHeart, BedDouble, Route, UtensilsCrossed, Hand];

type GuestJourneyProps = {
  /** Section ID from docs/Content.md, for example "z3.services.guests" */
  section: string;
  id: string;
  heading: string;
  text: string;
  chips: string[];
};

/**
 * The page's teal contrast band: five chips along a dotted "journey" line, from a guest's welcome to
 * their farewell. A dot travels along the line as you scroll and each chip lights up when the dot has
 * reached it. With reduced motion the dot rests at the end and every chip is lit.
 */
export function GuestJourney({ section, id, heading, text, chips }: GuestJourneyProps) {
  const ref = useScrollProgress<HTMLOListElement>((progress, list) => {
    const count = chips.length;
    list.querySelectorAll<HTMLElement>("[data-stop]").forEach((stop, index) => {
      stop.dataset.lit = String(progress >= 1 || progress >= index / Math.max(1, count - 1) - 0.02);
    });
  });
  if (chips.length === 0) return null;
  return (
    <Section variant="secondary" labelledBy={id} dataSection={section}>
      <SectionHeader divider="sprig" id={id} heading={heading} subheading={text} />
      <ol ref={ref} className={styles.list} data-count={chips.length}>
        <li className={styles.track} aria-hidden="true">
          <span className={styles.route} />
          <span className={styles.dot} />
        </li>
        {chips.map((chip, index) => {
          const Icon = ICONS[index % ICONS.length] ?? Hand;
          return (
            <li
              key={chip}
              className={styles.stop}
              data-stop
              data-lit="true"
              style={{ "--i": index } as CSSProperties}
            >
              <span className={styles.chip}>
                <Icon aria-hidden="true" size={20} />
                {chip}
              </span>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
