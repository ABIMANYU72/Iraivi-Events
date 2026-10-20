import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "@/components/sections/SectionHeader";
import styles from "./CeremonyCards.module.css";

export type CeremonyCardData = {
  id: string;
  title: string;
  tag: string;
  text: string;
  href: string;
};

type CeremonyCardsProps = {
  heading: string;
  subheading: string;
  linkLabel: string;
  /** Footer line on every card, for example that customs differ by family */
  note?: string;
  cards: CeremonyCardData[];
  variant?: SectionVariant;
};

export function CeremonyCards({
  heading,
  subheading,
  linkLabel,
  note,
  cards,
  variant = "sandal",
}: CeremonyCardsProps) {
  if (cards.length === 0) return null;
  return (
    <Section variant={variant} labelledBy="ceremonies-heading">
      <SectionHeader id="ceremonies-heading" heading={heading} subheading={subheading} ornament />
      <ul className={styles.grid}>
        {cards.map((card) => (
          <li key={card.id} className={`card-surface ${styles.card}`}>
            <p className={styles.tag}>{card.tag}</p>
            <Heading level={3}>{card.title}</Heading>
            <p>{card.text}</p>
            <Link href={card.href} className={styles.link}>
              {linkLabel}
              <VisuallyHidden>{` ${card.title}`}</VisuallyHidden>
            </Link>
            {note ? <p className={styles.note}>{note}</p> : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
