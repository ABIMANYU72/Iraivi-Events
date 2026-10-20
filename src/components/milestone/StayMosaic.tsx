import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./StayMosaic.module.css";

export type StayTile = { file: string; alt: string; label: string };

type StayMosaicProps = {
  /** Section ID from docs/Content.md, for example "z2.services.stay" */
  section: string;
  id: string;
  heading: string;
  text: string;
  /** Real gallery photos (room, washroom, dining), each with its caption as a chip */
  tiles: StayTile[];
  variant?: SectionVariant;
};

/**
 * A photo mosaic of the guest rooms, washroom and dining hall, each picture with its caption as a
 * chip on a gradient. The tiles appear in a ripple that starts at the middle and spreads outward.
 */
export function StayMosaic({
  section,
  id,
  heading,
  text,
  tiles,
  variant = "ivory",
}: StayMosaicProps) {
  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={text} ornament />
      {tiles.length > 0 ? (
        <ul className={styles.mosaic} data-count={tiles.length}>
          {tiles.map((tile, index) => (
            <Reveal
              key={tile.file}
              as="li"
              direction="scale"
              delay={rippleDelay(index, tiles.length)}
              className={styles.tile}
            >
              <figure className={`image-frame ${styles.figure}`}>
                <ManifestPicture
                  name={tile.file}
                  alt={tile.alt}
                  sizes="(min-width: 64rem) 25vw, 50vw"
                  className={styles.photo}
                />
                <figcaption className={styles.chip}>{tile.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}

/** Tiles nearest the middle of the mosaic appear first. */
function rippleDelay(index: number, count: number): number {
  const middle = (count - 1) / 2;
  return Math.round(Math.abs(index - middle) * 110);
}
