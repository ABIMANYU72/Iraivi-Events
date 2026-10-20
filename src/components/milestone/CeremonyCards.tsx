import Link from "next/link";
import { LotusBloom } from "@/components/graphics/LotusBloom";
import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";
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

/** A different lotus for each ceremony: five, eight and twelve petals */
const PETALS = [5, 8, 12] as const;

/**
 * Three tall arch cards, each topped with its own lotus that opens as it comes into view. They rise
 * in one after another, a warm gold glow lifts behind the one you hover, and on phones they form a
 * row you swipe through.
 */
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
    <Section variant={variant} labelledBy="ceremonies-heading" dataSection="z2.home.ceremonies">
      <SectionHeader id="ceremonies-heading" heading={heading} subheading={subheading} ornament />
      <Stagger as="ul" itemAs="li" step={140} className={styles.grid} itemClassName={styles.item}>
        {cards.map((card, index) => (
          <article key={card.id} className={styles.card}>
            <span className={styles.lotus}>
              <LotusBloom petals={PETALS[index % PETALS.length] ?? 8} size={84} />
            </span>
            <p className={styles.tag}>{card.tag}</p>
            <Heading level={3} className={styles.title}>
              {card.title}
            </Heading>
            <p>{card.text}</p>
            <Link href={card.href} className={styles.link}>
              {linkLabel}
              <VisuallyHidden>{` ${card.title}`}</VisuallyHidden>
            </Link>
            {note ? <p className={styles.note}>{note}</p> : null}
          </article>
        ))}
      </Stagger>
    </Section>
  );
}
