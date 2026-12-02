import Link from "next/link";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import styles from "./ServiceCards.module.css";

type LinkItem = { label: string; href: string };

type ServiceCardsProps = {
  section: string;
  id: string;
  heading: string;
  cards: Array<{ title: string; text: string; links: LinkItem[]; primary: LinkItem }>;
};

/** The two services side by side, each with its occasion links and one way in. */
export function ServiceCards({ section, id, heading, cards }: ServiceCardsProps) {
  return (
    <Section variant="sandal" labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} />
      <ul className={styles.grid}>
        {cards.map((card) => (
          <li key={card.title} className={`card-surface ${styles.card}`}>
            <Heading level={3}>{card.title}</Heading>
            <p>{card.text}</p>
            <ul className={styles.links}>
              {card.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <Button href={card.primary.href} variant="primary" arrow className={styles.primary}>
              {card.primary.label}
            </Button>
          </li>
        ))}
      </ul>
    </Section>
  );
}
