import Link from "next/link";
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
}: PostCardProps) {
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
