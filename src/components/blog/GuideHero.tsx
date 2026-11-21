import Link from "next/link";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { HeroOrnament } from "./HeroOrnament";
import { MarigoldPetals } from "@/components/graphics/MarigoldPetals";
import styles from "./GuideHero.module.css";

type GuideHeroProps = {
  title: string;
  backHref: string;
  backLabel: string;
  tags: string[];
  meta: string;
  dateTime: string;
  dateLabel: string;
  /** Which post layout this is; picks the emblem in the header drawing */
  layout?: string;
  /** Large question shown above the title */
  question?: string;
};

/** Post header: maroon band with drifting petals, the title, and the photo in a temple arch. */
export function GuideHero({
  title,
  backHref,
  backLabel,
  tags,
  meta,
  dateTime,
  dateLabel,
  layout,
  question,
}: GuideHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title">
      <MarigoldPetals />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.text}>
          <Link href={backHref} className={styles.back}>
            <span className={styles.arrow} aria-hidden="true">
              ←
            </span>
            {backLabel}
          </Link>
          <ul className={styles.tags} aria-label="Topics">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {question ? <p className={styles.question}>{question}</p> : null}
          <h1 id="post-title" className={question ? styles.titleSmall : styles.title}>
            {title}
          </h1>
          <span className={styles.rule} aria-hidden="true" />
          <p className={styles.meta}>
            {meta}
            <span aria-hidden="true"> · </span>
            <time dateTime={dateTime}>{dateLabel}</time>
          </p>
        </div>
        <HeroOrnament layout={layout} />
      </div>
      <div className={styles.skyline} aria-hidden="true">
        <GopuramSkyline layer={2} />
      </div>
    </section>
  );
}
