import { ArrowRight } from "lucide-react";
import Link from "next/link";
import styles from "./BlogHub.module.css";

export type HubDoor = {
  zone: "milestone" | "weddings";
  label: string;
  kicker: string;
  line: string;
  count: number;
  startHref?: string;
  startTitle?: string;
};

type BlogHubHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  total: number;
  doors: HubDoor[];
};

/** Header for the main blog: one heading, then a "door" for each zone with its guide count and a first read. */
export function BlogHubHero({ eyebrow, title, intro, total, doors }: BlogHubHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="blog-title" data-section="z1.blog.hero">
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 id="blog-title" className={styles.title}>
          {title}
        </h1>
        <p className={styles.intro}>{intro}</p>
        <p className={styles.total}>
          <strong>{total}</strong> guides
        </p>
        <div className={styles.doors}>
          {doors.map((door) => (
            <article
              key={door.zone}
              className={styles.door}
              data-door={door.zone}
              {...(door.zone === "weddings" ? { "data-zone": "weddings" } : {})}
            >
              <span className={styles.keystone} aria-hidden="true" />
              <p className={styles.doorKicker}>{door.kicker}</p>
              <h2 className={styles.doorTitle}>{door.label}</h2>
              <p className={styles.doorLine}>{door.line}</p>
              <p className={styles.doorCount}>
                <strong>{door.count}</strong> {door.count === 1 ? "guide" : "guides"}
              </p>
              {door.startHref && door.startTitle ? (
                <Link href={door.startHref} className={styles.doorStart}>
                  <span>Start here</span>
                  {door.startTitle}
                  <ArrowRight aria-hidden="true" size={18} />
                </Link>
              ) : null}
              <a href={`#zone-${door.zone}`} className={styles.doorBrowse}>
                Browse {door.label.toLowerCase()}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
