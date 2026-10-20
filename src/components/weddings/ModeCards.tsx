import { CalendarCheck, ListChecks, Sparkles, type LucideIcon } from "lucide-react";
import { IconBadge } from "@/components/graphics/IconBadge";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./ModeCards.module.css";

/** Full planning, Selected services, Day-of coordination */
const ICONS: LucideIcon[] = [Sparkles, ListChecks, CalendarCheck];

type ModeCardsProps = {
  /** Section ID from docs/Content.md, for example "z3.services.modes" */
  section: string;
  id: string;
  heading: string;
  items: Array<{ title: string; text: string; goodFor: string }>;
  variant?: SectionVariant;
};

/**
 * Three tall cards for the three ways of working together, each with an arch icon and its "Good for"
 * line as a pill. The middle card (Selected services) stands a little higher. The cards flip in, and
 * hovering raises a card and brightens its rose-gold border.
 */
export function ModeCards({ section, id, heading, items, variant = "ivory" }: ModeCardsProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader divider="sprig" id={id} heading={heading} />
      <ul className={styles.row}>
        {items.map((item, index) => (
          <Reveal
            key={item.title}
            as="li"
            direction="flip"
            delay={index * 120}
            className={styles.slot}
          >
            <article className={`card-surface ${styles.card}`}>
              <IconBadge icon={ICONS[index % ICONS.length] ?? Sparkles} shape="arch" size={60} />
              <Heading level={3}>{item.title}</Heading>
              <p>{item.text}</p>
              <p className={styles.pill}>{item.goodFor}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
