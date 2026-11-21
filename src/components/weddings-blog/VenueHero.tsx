import { Check, Download } from "lucide-react";
import Link from "next/link";
import styles from "./VenuePost.module.css";

type VenueHeroProps = {
  title: string;
  promise?: string;
  backHref: string;
  backLabel: string;
  meta: string;
  pdfHref?: string;
};

const MATTERS = ["Capacity", "Dining space", "Location for guests", "Rooms", "Hall rules"];

/** Header for the "scorecard" layout: a maroon band beside a clipboard of the five things that matter most. */
export function VenueHero({ title, promise, backHref, backLabel, meta, pdfHref }: VenueHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title" data-section="z3.post.hero">
      <div className={styles.heroInner}>
        <div className={styles.heroText}>
          <Link href={backHref} className={styles.heroBack}>
            ← {backLabel}
          </Link>
          <p className={styles.heroEyebrow}>Venues &amp; halls</p>
          <h1 id="post-title" className={styles.heroTitle}>
            {title}
          </h1>
          {promise ? <p className={styles.heroPromise}>{promise}</p> : null}
          {pdfHref ? (
            <a href={pdfHref} download className={styles.heroButton}>
              <Download aria-hidden="true" size={18} /> Printable visit sheet (PDF)
            </a>
          ) : null}
          <p className={styles.heroMeta}>{meta}</p>
        </div>
        <div className={styles.clipboard} aria-label="The five things that matter most">
          <span className={styles.clip} aria-hidden="true" />
          <p className={styles.clipTitle}>The five things that matter most</p>
          <ul>
            {MATTERS.map((item) => (
              <li key={item}>
                <span aria-hidden="true">
                  <Check size={16} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
