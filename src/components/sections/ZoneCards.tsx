import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SceneMandapam } from "@/components/graphics/SceneMandapam";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./ZoneCards.module.css";

/** Small illustration shown on a card in the "arch" and "feature" layouts */
export type ZoneScene = "diya" | "mandapam";

export type ZoneCardData = {
  title: string;
  tag?: string;
  text: string;
  buttonLabel: string;
  href: string;
  /** Optional bullet list (used on the Services page) */
  list?: string[];
  /** Optional one-line "Best for" note under the list */
  bestFor?: string;
  /** Anchor id, for links that jump to this card */
  id?: string;
  scene?: ZoneScene;
};

type ZoneCardsProps = {
  id: string;
  heading: string;
  subheading?: string;
  cards: ZoneCardData[];
  variant?: SectionVariant;
  /** Semantic level of the heading; the Services page passes 1 */
  headingLevel?: 1 | 2;
  /**
   * "grid": plain cards. "arch": tall arch cards with a mini scene (home). "feature": two large
   * horizontal cards, illustration and text alternating sides (services); the page hero carries
   * the section heading there, so `heading` and `subheading` are not shown in that layout.
   */
  layout?: "grid" | "arch" | "feature";
  /** Section ID from docs/Content.md */
  section?: string;
};

function Scene({ scene }: { scene?: ZoneScene }): ReactNode {
  if (scene === "mandapam") return <SceneMandapam className={styles.sceneSvg} />;
  if (scene === "diya") {
    return (
      <div className={styles.diyaScene}>
        <LotusLine className={styles.diyaLotus} />
        <DiyaGlow size={96} />
      </div>
    );
  }
  return null;
}

function Bullets({ items, ticks }: { items: string[]; ticks?: boolean }) {
  if (items.length === 0) return null;
  if (ticks) {
    return (
      <Stagger
        as="ul"
        itemAs="li"
        step={110}
        direction="left"
        distance={14}
        className={styles.checks}
      >
        {items.map((item) => (
          <span key={item} className={styles.check}>
            <Check aria-hidden="true" size={18} />
            {item}
          </span>
        ))}
      </Stagger>
    );
  }
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ZoneCards({
  id,
  heading,
  subheading,
  cards,
  variant = "sandal",
  headingLevel = 2,
  layout = "grid",
  section,
}: ZoneCardsProps) {
  if (cards.length === 0) return null;
  const cardHeading = headingLevel === 1 ? 2 : 3;

  if (layout === "feature") {
    return (
      <Section variant={variant} dataSection={section}>
        <div className={styles.features}>
          {cards.map((card, index) => (
            <Reveal
              key={card.href}
              direction={index % 2 === 0 ? "left" : "right"}
              distance={48}
              className={styles.featureWrap}
            >
              <article
                id={card.id}
                className={`card-surface ${styles.feature}`}
                data-flip={index % 2 === 1}
              >
                <div className={styles.featureArt}>
                  <Scene scene={card.scene} />
                </div>
                <div className={styles.featureBody}>
                  {card.tag ? <p className={styles.tag}>{card.tag}</p> : null}
                  <Heading level={2} size={2}>
                    {card.title}
                  </Heading>
                  <p>{card.text}</p>
                  <Bullets items={card.list ?? []} ticks />
                  {card.bestFor ? <p className={styles.bestFor}>{card.bestFor}</p> : null}
                  <div className={styles.action}>
                    <Button href={card.href} variant="primary" arrow>
                      {card.buttonLabel}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    );
  }

  if (layout === "arch") {
    return (
      <Section variant={variant} labelledBy={id} dataSection={section}>
        <SectionHeader id={id} heading={heading} subheading={subheading} level={headingLevel} />
        <Stagger as="ul" itemAs="li" step={140} className={styles.archGrid}>
          {cards.map((card) => (
            <article key={card.href} className={`card-surface ${styles.archCard}`}>
              <div className={styles.archTop}>
                <div className={styles.archScene}>
                  <Scene scene={card.scene} />
                </div>
              </div>
              <div className={styles.archBody}>
                {card.tag ? <p className={styles.tag}>{card.tag}</p> : null}
                <Heading level={cardHeading}>{card.title}</Heading>
                <p>{card.text}</p>
                <Bullets items={card.list ?? []} />
                <div className={styles.action}>
                  <Button href={card.href} variant="primary" arrow>
                    {card.buttonLabel}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </Stagger>
      </Section>
    );
  }

  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={subheading} level={headingLevel} />
      <ul className={styles.grid}>
        {cards.map((card) => (
          <li key={card.href} className={`card-surface ${styles.card}`}>
            {card.tag ? <p className={styles.tag}>{card.tag}</p> : null}
            <Heading level={cardHeading}>{card.title}</Heading>
            <p>{card.text}</p>
            <Bullets items={card.list ?? []} />
            {card.bestFor ? <p className={styles.bestFor}>{card.bestFor}</p> : null}
            <div className={styles.action}>
              <Button href={card.href} variant="primary">
                {card.buttonLabel}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
