import Link from "next/link";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { MarigoldPetals } from "@/components/graphics/MarigoldPetals";
import { SunburstMandala } from "@/components/graphics/SunburstMandala";
import styles from "./StoryHero.module.css";

type StoryHeroProps = {
  title: string;
  lead?: string;
  backHref: string;
  backLabel: string;
  tags: string[];
  meta: string;
  dateTime: string;
  dateLabel: string;
};

/** Full-width photo header: the picture fills the band, the title sits over a warm dark gradient. */
export function StoryHero({
  title,
  lead,
  backHref,
  backLabel,
  tags,
  meta,
  dateTime,
  dateLabel,
}: StoryHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title">
      <SunburstMandala opacity={0.22} className={styles.mandala} />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.shade} aria-hidden="true" />
      <MarigoldPetals />
      <div className={styles.inner}>
        <Link href={backHref} className={styles.back}>
          <span className={styles.arrow} aria-hidden="true">
            ←
          </span>
          {backLabel}
        </Link>
        <div className={styles.center}>
          <ul className={styles.tags} aria-label="Topics">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <h1 id="post-title" className={styles.title}>
            {title}
          </h1>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
          <p className={styles.meta}>
            {meta}
            <span aria-hidden="true"> · </span>
            <time dateTime={dateTime}>{dateLabel}</time>
          </p>
        </div>
      </div>
      <div className={styles.skyline} aria-hidden="true">
        <GopuramSkyline layer={2} />
      </div>
    </section>
  );
}
