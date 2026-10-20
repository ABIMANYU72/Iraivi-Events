import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { LeafSprigCorner } from "@/components/graphics/LeafSprigCorner";
import { LotusLine } from "@/components/graphics/LotusLine";
import { Heading } from "@/components/ui/Heading";
import styles from "./PostCard.module.css";

export type PostCardData = {
  href: string;
  title: string;
  description: string;
  /** Already formatted for display */
  dateLabel: string;
  isoDate: string;
  readingLabel: string;
  tags: string[];
};

type PostCardProps = PostCardData & {
  /** Larger treatment for the newest post */
  featured?: boolean;
  /**
   * Zone 1 treatment: a gold-framed card with a gradient header, the tags as pills above the
   * title, a corner ornament and an arrow that slides on hover. The header zooms slightly.
   */
  rich?: boolean;
  /** The drawing in the header of a rich card: a lotus (default) or a leaf sprig (Zone 3) */
  mark?: "lotus" | "sprig";
};

export function PostCard({
  href,
  title,
  description,
  dateLabel,
  isoDate,
  readingLabel,
  tags,
  featured = false,
  rich = false,
  mark = "lotus",
}: PostCardProps) {
  if (rich) {
    return (
      <article className={`card-surface ${styles.rich}`} data-featured={featured}>
        <div className={styles.header} aria-hidden="true">
          {mark === "sprig" ? (
            <LeafSprigCorner corner="bottom-right" size={150} className={styles.headerSprig} />
          ) : (
            <LotusLine className={styles.headerLotus} />
          )}
        </div>
        <div className={styles.richBody}>
          {tags.length > 0 ? (
            <ul className={styles.pills}>
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          ) : null}
          <Heading level={2} size={3} className={styles.title}>
            <Link href={href} className={styles.link}>
              {title}
            </Link>
          </Heading>
          <p>{description}</p>
          <p className={styles.meta}>
            <time dateTime={isoDate}>{dateLabel}</time>
            <span aria-hidden="true"> · </span>
            <span>{readingLabel}</span>
            <ArrowRight aria-hidden="true" size={20} className={styles.arrow} />
          </p>
        </div>
      </article>
    );
  }
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`}>
      <p className={styles.meta}>
        <time dateTime={isoDate}>{dateLabel}</time>
        <span aria-hidden="true"> · </span>
        <span>{readingLabel}</span>
      </p>
      <Heading level={2} size={3} className={styles.title}>
        <Link href={href} className={styles.link}>
          {title}
        </Link>
      </Heading>
      <p>{description}</p>
      {tags.length > 0 ? (
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
