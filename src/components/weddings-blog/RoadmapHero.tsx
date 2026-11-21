import { Download } from "lucide-react";
import Link from "next/link";
import styles from "./Roadmap.module.css";

type RoadmapHeroProps = {
  title: string;
  promise?: string;
  backHref: string;
  backLabel: string;
  meta: string;
  pdfHref?: string;
};

const MILESTONES = [
  { big: "12", small: "months" },
  { big: "9", small: "months" },
  { big: "6", small: "months" },
  { big: "4", small: "months" },
  { big: "2", small: "months" },
  { big: "1", small: "month" },
  { big: "7", small: "days" },
  { big: "0", small: "wedding" },
];

/** Header for the countdown layout: a track of milestones from 12 months down to the wedding day. */
export function RoadmapHero({
  title,
  promise,
  backHref,
  backLabel,
  meta,
  pdfHref,
}: RoadmapHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title" data-section="z3.post.hero">
      <div className={styles.heroInner}>
        <Link href={backHref} className={styles.heroBack}>
          ← {backLabel}
        </Link>
        <p className={styles.heroEyebrow}>Countdown roadmap</p>
        <h1 id="post-title" className={styles.heroTitle}>
          {title}
        </h1>
        {promise ? <p className={styles.heroPromise}>{promise}</p> : null}
        <ol className={styles.track} aria-label="Countdown milestones">
          {MILESTONES.map((item) => (
            <li key={`${item.big}-${item.small}`} data-last={item.big === "0"}>
              <span className={styles.trackBig}>{item.big}</span>
              <span className={styles.trackSmall}>{item.small}</span>
            </li>
          ))}
        </ol>
        <div className={styles.heroRow}>
          {pdfHref ? (
            <a href={pdfHref} download className={styles.heroButton}>
              <Download aria-hidden="true" size={18} /> Printable checklist (PDF)
            </a>
          ) : null}
          <p className={styles.heroMeta}>{meta}</p>
        </div>
      </div>
    </section>
  );
}
