import { ArchPortal } from "@/components/graphics/ArchPortal";
import { KolamBorder } from "@/components/graphics/KolamBorder";
import { CurtainWipe } from "@/components/motion/CurtainWipe";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import styles from "./AboutArchHero.module.css";

type AboutArchHeroProps = { image: { file: string; alt: string } };

/**
 * A wide arched crop of the ceremony photo under the About title, between two kolam borders. The
 * picture is uncovered from the bottom upward as the page loads.
 */
export function AboutArchHero({ image }: AboutArchHeroProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.arch}>
        <ArchPortal aspectRatio="7 / 4">
          <CurtainWipe direction="up" className={styles.wipe}>
            <ManifestPicture
              name={image.file}
              alt={image.alt}
              priority
              sizes="(min-width: 48rem) 40rem, 90vw"
            />
          </CurtainWipe>
        </ArchPortal>
      </div>
      <KolamBorder className={styles.kolam} />
    </div>
  );
}
