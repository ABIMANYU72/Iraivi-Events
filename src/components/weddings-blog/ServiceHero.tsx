import Link from "next/link";
import styles from "./ServicePost.module.css";

type ServiceHeroProps = {
  title: string;
  promise?: string;
  backHref: string;
  backLabel: string;
  meta: string;
  /** id of the "three service levels" heading, for the menu links */
  levelsId?: string;
};

const LEVELS = ["Full planning", "Partial planning", "Day-of coordination"];

/** Header for the "service menu" layout: the title beside a menu card listing the three service levels. */
export function ServiceHero({
  title,
  promise,
  backHref,
  backLabel,
  meta,
  levelsId,
}: ServiceHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="post-title" data-section="z3.post.hero">
      <div className={styles.heroInner}>
        <div className={styles.heroText}>
          <Link href={backHref} className={styles.back}>
            ← {backLabel}
          </Link>
          <p className={styles.eyebrow}>Planning guide</p>
          <h1 id="post-title" className={styles.h1}>
            {title}
          </h1>
          {promise ? <p className={styles.promise}>{promise}</p> : null}
          <p className={styles.meta}>{meta}</p>
        </div>
        <nav className={styles.menuCard} aria-label="Service levels">
          <p className={styles.menuTitle}>Service menu</p>
          <ul className={styles.menuList}>
            {LEVELS.map((level, index) => (
              <li key={level}>
                <a href={levelsId ? `#${levelsId}` : "#"}>
                  {level}
                  <span>Level {index + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
