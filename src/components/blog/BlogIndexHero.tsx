import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { MarigoldPetals } from "@/components/graphics/MarigoldPetals";
import { SunburstMandala } from "@/components/graphics/SunburstMandala";
import styles from "./BlogIndexHero.module.css";

type BlogIndexHeroProps = {
  title: string;
  intro: string;
  /** Short facts shown as chips, for example "11 guides" */
  facts: string[];
};

/** Header for the blog index: a turning mandala, drifting petals and a glowing lamp-light, no photographs. */
export function BlogIndexHero({ title, intro, facts }: BlogIndexHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby="blog-title" data-section="z2.blog.hero">
      <SunburstMandala opacity={0.2} className={styles.mandala} />
      <div className={styles.glow} aria-hidden="true" />
      <MarigoldPetals />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>The Iraivi Events journal</p>
        <h1 id="blog-title" className={styles.title}>
          {title}
        </h1>
        <span className={styles.rule} aria-hidden="true" />
        <p className={styles.intro}>{intro}</p>
        <ul className={styles.facts}>
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
      <div className={styles.skyline} aria-hidden="true">
        <GopuramSkyline layer={2} />
      </div>
    </section>
  );
}
