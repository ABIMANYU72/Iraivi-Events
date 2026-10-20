import Link from "next/link";
import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./CeremonyMedallions.module.css";

export type Medallion = { id: string; numeral: string; title: string; tag: string; href: string };

type CeremonyMedallionsProps = {
  /** Section ID from docs/Content.md, for example "z2.about.ceremonies" */
  section: string;
  id: string;
  heading: string;
  text: string;
  items: Medallion[];
  variant?: SectionVariant;
};

/**
 * Three round medallions with the ceremony numbers 60, 70 and 80, each linking to its place on the
 * Services page. A gold ring turns slowly while a medallion is hovered or focused.
 */
export function CeremonyMedallions({
  section,
  id,
  heading,
  text,
  items,
  variant = "sandal",
}: CeremonyMedallionsProps) {
  return (
    <Section variant={variant} labelledBy={id} dataSection={section} narrow>
      <SectionHeader id={id} heading={heading} subheading={text} ornament />
      <Stagger
        as="ul"
        itemAs="li"
        step={130}
        direction="scale"
        className={styles.row}
        itemClassName={styles.cell}
      >
        {items.map((item) => (
          <Link key={item.id} href={item.href} className={styles.link}>
            <span className={styles.medallion} aria-hidden="true">
              <span className={styles.ring} />
              <span className={styles.numeral}>{item.numeral}</span>
            </span>
            <span className={styles.label}>
              {item.title} ({item.tag})
            </span>
          </Link>
        ))}
      </Stagger>
    </Section>
  );
}
