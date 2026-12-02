import { Armchair, Eye, HeartHandshake, Users, type LucideIcon } from "lucide-react";
import { IconBadge } from "@/components/graphics/IconBadge";
import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./ValueRow.module.css";

/** Respect, Comfort, Clarity and Presence, in the order of the content file */
const ICONS: LucideIcon[] = [HeartHandshake, Armchair, Eye, Users];

type ValueRowProps = {
  /** Section ID from docs/Content.md, for example "z2.about.values" */
  section: string;
  id: string;
  heading: string;
  /** One line under the heading */
  intro?: string;
  items: Array<{ title: string; text: string }>;
  variant?: SectionVariant;
};

/** Four icon badges in one row, separated by long hairlines, appearing one after another. */
export function ValueRow({
  section,
  id,
  heading,
  intro,
  items,
  variant = "sandal",
}: ValueRowProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={intro} ornament />
      <Stagger as="ul" itemAs="li" step={110} className={styles.row} itemClassName={styles.cell}>
        {items.map((item, index) => (
          <div key={item.title} className={styles.item}>
            <IconBadge icon={ICONS[index % ICONS.length] ?? Users} size={64} />
            <Heading level={3}>{item.title}</Heading>
            <p>{item.text}</p>
          </div>
        ))}
      </Stagger>
    </Section>
  );
}
