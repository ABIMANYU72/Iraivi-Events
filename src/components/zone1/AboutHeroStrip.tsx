import { SceneFamilyBlessing } from "@/components/graphics/SceneFamilyBlessing";
import { Parallax } from "@/components/motion/Parallax";
import styles from "./AboutHeroStrip.module.css";

type AboutHeroStripProps = { alt: string };

/**
 * A wide crop of the family-blessing illustration, drawn as three depth layers that drift at
 * different speeds on desktop. It sits under the About page title.
 */
export function AboutHeroStrip({ alt }: AboutHeroStripProps) {
  return (
    <div className={styles.strip} role="img" aria-label={alt}>
      <Parallax speed={-0.35} className={styles.layer}>
        <SceneFamilyBlessing layer="back" className={styles.scene} />
      </Parallax>
      <Parallax speed={0.25} className={styles.layer}>
        <SceneFamilyBlessing layer="mid" className={styles.scene} />
      </Parallax>
      <Parallax speed={0.6} className={styles.layer}>
        <SceneFamilyBlessing layer="front" className={styles.scene} />
      </Parallax>
    </div>
  );
}
