"use client";

import { Gem, Sparkles, Sprout, type LucideIcon } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./StylePills.module.css";

/** Traditional, Contemporary, A blend */
const ICONS: LucideIcon[] = [Sprout, Sparkles, Gem];

type StylePillsProps = {
  /** Section ID from docs/Content.md, for example "z3.home.styles" */
  section: string;
  id: string;
  heading: string;
  text: string;
  items: Array<{ title: string; text: string }>;
  variant?: SectionVariant;
};

/**
 * Three pill-shaped panels. A highlight slides to the pill you hover, tap or tab to, the words in it
 * come forward while the others soften, and a small track beneath carries a knob to the same place.
 * Every pill's text stays in the page at all times.
 */
export function StylePills({
  section,
  id,
  heading,
  text,
  items,
  variant = "ivory",
}: StylePillsProps) {
  const [active, setActive] = useState(0);
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader divider="sprig" id={id} heading={heading} subheading={text} />
      <Reveal className={styles.wrap}>
        <ul
          className={styles.pills}
          style={{ "--active": active, "--count": items.length } as CSSProperties}
        >
          <li className={styles.highlight} aria-hidden="true" />
          {items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length] ?? Sprout;
            return (
              <li
                key={item.title}
                className={styles.pill}
                data-active={index === active}
                tabIndex={0}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <Icon aria-hidden="true" size={26} className={styles.icon} />
                <div>
                  <Heading level={3}>{item.title}</Heading>
                  <p>{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <div
          className={styles.track}
          aria-hidden="true"
          style={{ "--active": active, "--count": items.length } as CSSProperties}
        >
          <span className={styles.rail} />
          <span className={styles.knob} />
        </div>
      </Reveal>
    </Section>
  );
}
