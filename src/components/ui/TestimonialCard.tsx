import type { ReactNode } from "react";
import { Card } from "./Card";
import styles from "./TestimonialCard.module.css";

type TestimonialCardProps = {
  quote: string;
  author: string;
  context?: string;
  /** Optional photo element (for example a ManifestPicture) */
  photo?: ReactNode;
};

export function TestimonialCard({ quote, author, context, photo }: TestimonialCardProps) {
  return (
    <Card as="figure" className={styles.card}>
      {photo ? <div className={styles.photo}>{photo}</div> : null}
      <blockquote className={styles.quote}>{quote}</blockquote>
      <figcaption className={styles.caption}>
        <strong>{author}</strong>
        {context ? <span className={styles.context}>{context}</span> : null}
      </figcaption>
    </Card>
  );
}
