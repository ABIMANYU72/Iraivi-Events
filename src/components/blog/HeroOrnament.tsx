import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { SunburstMandala } from "@/components/graphics/SunburstMandala";
import { MotifIcon } from "./Motif";
import styles from "./HeroOrnament.module.css";

/**
 * A drawn temple arch for post headers instead of a photograph: a slowly turning mandala, two
 * counter-turning dotted rings, a glowing emblem for the kind of post, and a lamp.
 */
export function HeroOrnament({ layout }: { layout?: string }) {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.arch}>
        <SunburstMandala opacity={0.35} className={styles.mandala} />
        <span className={`${styles.ring} ${styles.ringOne}`} />
        <span className={`${styles.ring} ${styles.ringTwo}`} />
        <span className={styles.emblem}>
          <MotifIcon layout={layout} size={72} />
        </span>
      </div>
      <DiyaGlow size={56} className={styles.diya} />
    </div>
  );
}
