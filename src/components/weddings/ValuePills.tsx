import { Eye, Flower2, Heart, ShieldCheck, type LucideIcon } from "lucide-react";
import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./ValuePills.module.css";

/** Warmth, Respect for tradition, Clarity, Reliability */
const ICONS: LucideIcon[] = [Heart, Flower2, Eye, ShieldCheck];

type ValuePillsProps = {
  /** Section ID from docs/Content.md, for example "z3.about.values" */
  section: string;
  id: string;
  heading: string;
  items: Array<{ title: string; text: string }>;
  variant?: SectionVariant;
};

/** Four pill cards in a 2 by 2 grid; a rose-gold ring turns around an icon while its card is hovered. */
export function ValuePills({ section, id, heading, items, variant = "sandal" }: ValuePillsProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader divider="sprig" id={id} heading={heading} />
      <Stagger as="ul" itemAs="li" step={110} className={styles.grid} itemClassName={styles.cell}>
        {items.map((item, index) => {
          const Icon = ICONS[index % ICONS.length] ?? Heart;
          return (
            <article key={item.title} className={`card-surface ${styles.pill}`}>
              <span className={styles.icon} aria-hidden="true">
                <span className={styles.ring} />
                <Icon size={30} strokeWidth={1.6} />
              </span>
              <div>
                <Heading level={3}>{item.title}</Heading>
                <p>{item.text}</p>
              </div>
            </article>
          );
        })}
      </Stagger>
    </Section>
  );
}
