import { MediaImage } from "@/components/gallery/MediaImage";
import styles from "./AboutPortrait.module.css";

type AboutPortraitProps = {
  image: { file: string; width: number; height: number; alt: string };
};

/**
 * The About hero portrait: a cut-out photo standing in a maroon arch with a gold double rim, a
 * soft golden halo behind and a gold base line. He stands on the hero floor, head a little above the arch. No animation.
 */
export function AboutPortrait({ image }: AboutPortraitProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.stage}>
        <span className={styles.halo} aria-hidden="true" />
        <span className={styles.arch} aria-hidden="true" />
        <figure className={styles.figure}>
          <MediaImage
            image={{ src: image.file, width: image.width, height: image.height }}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 48rem) 22rem, 80vw"
            className={styles.img}
          />
        </figure>
      </div>
    </div>
  );
}
