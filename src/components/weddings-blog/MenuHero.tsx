import Link from "next/link";
import { LeafIllustration } from "./LeafIllustration";
import styles from "./MenuPost.module.css";

type MenuHeroProps = {
  title: string;
  promise?: string;
  backHref: string;
  backLabel: string;
  meta: string;
  /** id of the "plans for 300 / 500 / 1,000" heading */
  plansId?: string;
};

/** Header for the "menu card" layout: a deep teal band with a banana leaf and the three guest counts. */
export function MenuHero({ title, promise, backHref, backLabel, meta, plansId }: MenuHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title" data-section="z3.post.hero">
      <LeafIllustration className={styles.heroLeaf} size={520} />
      <div className={styles.heroInner}>
        <Link href={backHref} className={styles.heroBack}>
          ← {backLabel}
        </Link>
        <p className={styles.heroEyebrow}>Food &amp; catering</p>
        <h1 id="post-title" className={styles.heroTitle}>
          {title}
        </h1>
        {promise ? <p className={styles.heroPromise}>{promise}</p> : null}
        <ul className={styles.heroTiers} aria-label="Guest counts covered">
          {["300", "500", "1,000"].map((count) => (
            <li key={count}>
              <a href={plansId ? `#${plansId}` : "#"}>
                <strong>{count}</strong> guests
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.heroMeta}>{meta}</p>
      </div>
    </section>
  );
}
