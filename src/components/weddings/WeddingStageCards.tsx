import Link from "next/link";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { PrefillButton } from "@/components/ui/PrefillButton";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "@/components/sections/SectionHeader";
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
    <Section variant={variant} labelledBy="stages-heading">
      <SectionHeader
        divider="sprig"
        id="stages-heading"
        heading={heading}
        subheading={subheading}
      />
      <ul className={styles.grid}>
        {cards.map((card) => (
          <li key={card.id} className={`card-surface ${styles.card}`}>
            <div className={styles.media}>
              <MediaSlot
                slot={card.media}
                shape="arch"
                aspectRatio="4 / 3"
                sizes="(min-width: 48rem) 30vw, 80vw"
              />
            </div>
            <Heading level={3}>{card.title}</Heading>
            <p>{card.text}</p>
            <div className={styles.actions}>
              <PrefillButton label={planLabel} prefill={{ eventType: card.eventType }} />
              <Link href={card.detailsHref} className={styles.link}>
                {detailsLabel}
                <VisuallyHidden>{` ${card.title}`}</VisuallyHidden>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
