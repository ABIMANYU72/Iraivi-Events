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

const ICONS: Record<ServiceIcon, LucideIcon> = {
  venue: Building2,
  decoration: Sparkles,
  catering: UtensilsCrossed,
  photography: Camera,
  stay: BedDouble,
  day: CalendarCheck,
};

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
          direction="flip"
          distance={28}
          className={styles.bento}
        >
          {items.map((item, index) => (
            <div key={item.title} className={`card-surface ${styles.bentoItem}`} data-slot={index}>
              <span className="card-icon">
                <IconBadge icon={ICONS[item.icon]} size={index < 2 ? 64 : 52} />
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
