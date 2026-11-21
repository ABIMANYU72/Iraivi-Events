import type { CSSProperties } from "react";
import {
  BedDouble,
  Building2,
  Camera,
  CalendarCheck,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { IconBadge } from "@/components/graphics/IconBadge";
import { Stagger } from "@/components/motion/Stagger";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./ServiceGrid.module.css";

export type ServiceIcon = "venue" | "decoration" | "catering" | "photography" | "stay" | "day";

export const ICONS: Record<ServiceIcon, LucideIcon> = {
  venue: Building2,
  decoration: Sparkles,
  catering: UtensilsCrossed,
  photography: Camera,
  stay: BedDouble,
  day: CalendarCheck,
};

/** Reading order of the desktop bento by diagonal: cards on the same diagonal appear together */
const WAVE = [0, 2, 3, 1, 2, 4];

export type ServiceItem = { icon: ServiceIcon; title: string; text: string };

type ServiceGridProps = {
  id?: string;
  heading: string;
  subheading?: string;
  items: ServiceItem[];
  divider?: "ornament" | "sprig";
  variant?: SectionVariant;
  /** "bento": one wide card, one tall card and four small ones, flipping in from below (Zone 1) */
  layout?: "grid" | "bento";
  /** Zone 3: the cards appear in a diagonal wave and the icons draw their strokes, in arch badges */
  diagonal?: boolean;
  /** Section ID from docs/Content.md */
  section?: string;
};

/** Icon, title and text cards. Icons are filled with the zone's secondary colour. */
export function ServiceGrid({
  id = "services-grid-heading",
  heading,
  subheading,
  items,
  divider,
  variant = "ivory",
  layout = "grid",
  diagonal = false,
  section,
}: ServiceGridProps) {
  if (items.length === 0) return null;
  if (layout === "bento") {
    return (
      <Section variant={variant} labelledBy={id} dataSection={section}>
        <SectionHeader divider={divider} id={id} heading={heading} subheading={subheading} />
        <Stagger
          as="ul"
          itemAs="li"
          step={90}
          delays={diagonal ? WAVE.map((wave) => wave * 120) : undefined}
          direction={diagonal ? "up" : "flip"}
          distance={28}
          className={styles.bento}
        >
          {items.map((item, index) => (
            <div
              key={item.title}
              className={`card-surface ${styles.bentoItem}`}
              data-slot={index}
              data-draw={diagonal}
              style={{ "--wave": WAVE[index] ?? index } as CSSProperties}
            >
              <span className="card-icon">
                <IconBadge
                  icon={ICONS[item.icon]}
                  size={index < 2 ? 64 : 52}
                  shape={diagonal ? "arch" : "circle"}
                />
              </span>
              <Heading level={3}>{item.title}</Heading>
              <p>{item.text}</p>
            </div>
          ))}
        </Stagger>
      </Section>
    );
  }
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader divider={divider} id={id} heading={heading} subheading={subheading} />
      <ul className={styles.grid}>
        {items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.title} className={`card-surface ${styles.item}`}>
              <span className={`card-icon ${styles.badge}`}>
                <Icon aria-hidden="true" size={24} />
              </span>
              <Heading level={3}>{item.title}</Heading>
              <p>{item.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
