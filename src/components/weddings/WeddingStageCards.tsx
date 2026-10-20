import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { RingsInterlock } from "@/components/graphics/RingsInterlock";
import { SceneMandapam } from "@/components/graphics/SceneMandapam";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { PrefillButton } from "@/components/ui/PrefillButton";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";
import type { MediaSlot as MediaSlotData } from "@/content/media";
import styles from "./WeddingStageCards.module.css";

export type StageCardData = {
  id: string;
  title: string;
  text: string;
  /** Value to select in the enquiry form's celebration type */
  eventType: string;
  detailsHref: string;
  media: MediaSlotData;
};

type WeddingStageCardsProps = {
  heading: string;
  subheading: string;
  planLabel: string;
  detailsLabel: string;
  cards: StageCardData[];
  variant?: SectionVariant;
};

/** The drawing at the top of each stage card (a real photo replaces it once one is set). */
export function StageArt({ id }: { id: string }): ReactNode {
  if (id === "engagement") return <RingsInterlock size={120} />;
  if (id === "wedding") {
    return (
      <div className={styles.mandap}>
        <SceneMandapam className={styles.mandapSvg} />
      </div>
    );
  }
  return <DiyaGlow size={84} />;
}

/**
 * The three stages as cards that fan out like a hand of cards: the Wedding card in the middle is the
 * largest, the others lean away from it. Hovering straightens a card and raises it. On phones they
 * are a row of cards to swipe through.
 */
export function WeddingStageCards({
  heading,
  subheading,
  planLabel,
  detailsLabel,
  cards,
  variant = "sandal",
}: WeddingStageCardsProps) {
  if (cards.length === 0) return null;
  return (
    <Section
      variant={variant}
      labelledBy="stages-heading"
      dataSection="z3.home.stages"
      className={styles.section}
    >
      <SectionHeader
        divider="sprig"
        id="stages-heading"
        heading={heading}
        subheading={subheading}
      />
      <ul className={styles.fan}>
        {cards.map((card, index) => (
          <Reveal
            key={card.id}
            as="li"
            direction="scale"
            delay={index * 140}
            className={styles.slot}
          >
            <article
              className={`card-surface ${styles.card}`}
              data-position={index === 1 ? "centre" : index === 0 ? "left" : "right"}
              style={{ "--n": index } as CSSProperties}
            >
              <div className={styles.art}>
                {card.media.src ? (
                  <MediaSlot
                    slot={card.media}
                    shape="arch"
                    aspectRatio="4 / 3"
                    sizes="(min-width: 48rem) 30vw, 80vw"
                  />
                ) : (
                  <StageArt id={card.id} />
                )}
              </div>
              <Heading level={3}>{card.title}</Heading>
              <p>{card.text}</p>
              <div className={styles.actions}>
                <PrefillButton
                  label={planLabel}
                  prefill={{ eventType: card.eventType }}
                  className={styles.plan}
                />
                <Link href={card.detailsHref} className={styles.link}>
                  {detailsLabel}
                  <VisuallyHidden>{` ${card.title}`}</VisuallyHidden>
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
