import Link from "next/link";
import { SceneCelebrationTable } from "@/components/graphics/SceneCelebrationTable";
import { SceneFamilyBlessing } from "@/components/graphics/SceneFamilyBlessing";
import { SceneMandapam } from "@/components/graphics/SceneMandapam";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { Heading } from "@/components/ui/Heading";
import type { MediaSlot as MediaSlotData } from "@/content/media";
import styles from "./CaseStudyCard.module.css";

export type CaseStudyScene = "family" | "mandapam" | "table";

export type CaseStudyCardData = {
  href: string;
  title: string;
  eventType: string;
  summary: string;
  /** Badge text, set only for sample entries */
  sampleLabel?: string;
  image: MediaSlotData;
  /**
   * Illustration shown in place of the photo while the case study has none (Zone 1). With a
   * scene, the "Sample" label is a ribbon across the top corner.
   */
  scene?: CaseStudyScene;
  /** Text of the link that opens the case study, for example "Read the story" */
  readLabel: string;
};

/** "arch": the illustration sits in a rose-gold arch (Zone 3); "rounded" is the default rounded window. */
export type CaseStudyFrame = "rounded" | "arch";

type CaseStudyCardProps = CaseStudyCardData & {
  /** Semantic heading level; 2 when the card follows the page H1 directly, otherwise 3 */
  headingLevel?: 2 | 3;
  frame?: CaseStudyFrame;
};

export function CaseStudyCard({
  href,
  title,
  eventType,
  summary,
  sampleLabel,
  image,
  scene,
  readLabel,
  headingLevel = 3,
  frame = "rounded",
}: CaseStudyCardProps) {
  const useScene = Boolean(scene) && !image.src;
  return (
    <article className={`card-surface ${styles.card}`}>
      {useScene ? (
        <div
          className={styles.scene}
          role="img"
          aria-label={image.alt}
          data-scene={scene}
          data-frame={frame}
        >
          {scene === "family" ? <SceneFamilyBlessing className={styles.sceneSvg} /> : null}
          {scene === "mandapam" ? <SceneMandapam className={styles.sceneSvg} /> : null}
          {scene === "table" ? <SceneCelebrationTable className={styles.sceneSvg} /> : null}
          {sampleLabel ? <span className={styles.ribbon}>{sampleLabel}</span> : null}
        </div>
      ) : (
        <MediaSlot slot={image} aspectRatio="16 / 10" sizes="(min-width: 64rem) 30vw, 90vw" />
      )}
      <div className={styles.body}>
        <p className={styles.meta}>
          <span>{eventType}</span>
          {sampleLabel && !useScene ? <span className={styles.badge}>{sampleLabel}</span> : null}
        </p>
        <Heading level={headingLevel} size={3} className={styles.title}>
          {title}
        </Heading>
        <p>{summary}</p>
        {/* The accessible name starts with the visible text and adds which story it opens */}
        <Link href={href} className={styles.link} aria-label={`${readLabel}: ${title}`}>
          {readLabel}
        </Link>
      </div>
    </article>
  );
}
