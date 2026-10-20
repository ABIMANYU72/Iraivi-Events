import { Armchair, Flower2, MessagesSquare, UserCheck, type LucideIcon } from "lucide-react";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./WhyUs.module.css";

export type WhyUsIcon = "user" | "tradition" | "comfort" | "clarity";

const ICONS: Record<WhyUsIcon, LucideIcon> = {
  user: UserCheck,
  tradition: Flower2,
  comfort: Armchair,
  clarity: MessagesSquare,
};

export type WhyUsItem = { icon: WhyUsIcon; title: string; text: string };

type WhyUsProps = {
  id?: string;
  heading: string;
  items: WhyUsItem[];
  subheading?: string;
  ornament?: boolean;
  divider?: "ornament" | "sprig";
  variant?: SectionVariant;
};

export function WhyUs({
  id = "why-us-heading",
  heading,
  items,
  subheading,
  ornament,
  divider,
  variant = "sandal",
}: WhyUsProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id}>
      <SectionHeader
        divider={divider}
        id={id}
        heading={heading}
        subheading={subheading}
        ornament={ornament}
      />
      <ul className={styles.grid}>
        {items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.title} className={`card-surface ${styles.item}`}>
              <Icon aria-hidden="true" size={28} className={`card-icon ${styles.icon}`} />
              <Heading level={3}>{item.title}</Heading>
              <p>{item.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
