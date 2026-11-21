import { MediaImage } from "@/components/gallery/MediaImage";
import styles from "./AboutPortrait.module.css";

type AboutPortraitProps = {
  image: { file: string; width: number; height: number; alt: string };
};

/** The welcome photo under the About title, in a gold double frame. No animation. */
export function AboutPortrait({ image }: AboutPortraitProps) {
  return (
    <div className={styles.wrap}>
      <figure className={styles.frame}>
        <div className={styles.photo}>
          <MediaImage
            image={{ src: image.file, width: image.width, height: image.height }}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 48rem) 36rem, 90vw"
            className={styles.img}
          />
        </div>
      </figure>
    </div>
  );
}
