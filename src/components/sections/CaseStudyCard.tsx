import Link from "next/link";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Heading } from "@/components/ui/Heading";
import type { MediaSlot as MediaSlotData } from "@/content/media";
import styles from "./CaseStudyCard.module.css";

export type CaseStudyCardData = {
  href: string;
  title: string;
  eventType: string;
  summary: string;
  /** Badge text, set only for sample entries */
  sampleLabel?: string;
  image: MediaSlotData;
};

export function CaseStudyCard({
  href,
  title,
  eventType,
  summary,
  sampleLabel,
  image,
}: CaseStudyCardData) {
  return (
    <article className={styles.card}>
      <MediaSlot slot={image} aspectRatio="16 / 10" sizes="(min-width: 64rem) 30vw, 90vw" />
      <div className={styles.body}>
        <p className={styles.meta}>
          <span>{eventType}</span>
          {sampleLabel ? <span className={styles.badge}>{sampleLabel}</span> : null}
        </p>
        <Heading level={3} className={styles.title}>
          <Link href={href} className={styles.link}>
            {title}
          </Link>
        </Heading>
        <p>{summary}</p>
      </div>
    </article>
  );
}
