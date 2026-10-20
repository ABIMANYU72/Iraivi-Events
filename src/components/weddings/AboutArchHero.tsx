import { LeafSprigCorner } from "@/components/graphics/LeafSprigCorner";
import { SceneFamilyBlessing } from "@/components/graphics/SceneFamilyBlessing";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
import styles from "./AboutArchHero.module.css";

type AboutArchHeroProps = {
  /** Section ID from docs/Content.md, for example "z3.about.hero" */
  section: string;
  id: string;
  title: string;
  /** Accessible description of the illustration */
  alt: string;
};

/** The arch's outline in a 200 by 250 box: up the left side, over the dome, down the right side. */
const ARCH = "M8 246V100A92 92 0 0 1 192 100V246Z";

/**
 * Zone 3 About hero: the family-blessing illustration inside a rose-gold arch whose outline draws
 * itself while the scene fades in, with the page title overlapping the arch's lower edge and sprigs
 * in the corners. The title is the page's only h1.
 */
export function AboutArchHero({ section, id, title, alt }: AboutArchHeroProps) {
  return (
    <section className={styles.hero} aria-labelledby={id} data-section={section}>
      <LeafSprigCorner corner="top-left" size={150} className={styles.sprigLeft} />
      <LeafSprigCorner corner="top-right" size={150} className={styles.sprigRight} />
      <div className={styles.inner}>
        <div className={styles.arch}>
          <div className={styles.scene} role="img" aria-label={alt}>
            <SceneFamilyBlessing className={styles.sceneSvg} />
          </div>
          <svg
            className={styles.outline}
            viewBox="0 0 200 254"
            aria-hidden="true"
            focusable="false"
          >
            <path d={ARCH} pathLength={1} className={styles.line} />
          </svg>
        </div>
        <div className={styles.title}>
          <SplitHeading level={1} id={id} align="center" animateOnLoad>
            {title}
          </SplitHeading>
          <SprigDivider />
        </div>
      </div>
    </section>
  );
}
