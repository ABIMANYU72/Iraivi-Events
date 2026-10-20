import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { hasManifestImage } from "@/lib/milestoneImages";
import styles from "./MomentsStrip.module.css";

export type Moment = { file: string; caption: string; alt: string };

type MomentsStripProps = {
  heading: string;
  subheading: string;
  linkLabel: string;
  href: string;
  moments: Moment[];
  variant?: SectionVariant;
};

/** Real gallery photos with their captions. Photos missing from the manifest are skipped. */
export function MomentsStrip({
  heading,
  subheading,
  linkLabel,
  href,
  moments,
  variant = "sandal",
}: MomentsStripProps) {
  const available = moments.filter((moment) => hasManifestImage(moment.file));
  if (available.length === 0) return null;
  return (
    <Section variant={variant} labelledBy="moments-heading" dataSection="z2.home.moments">
      <SectionHeader id="moments-heading" heading={heading} subheading={subheading} ornament />
      <ul className={styles.strip}>
        {available.map((moment) => (
          <li key={moment.caption} className={styles.item}>
            <figure className={`image-frame ${styles.figure}`}>
              <ManifestPicture
                name={moment.file}
                alt={moment.alt}
                sizes="(min-width: 64rem) 20vw, (min-width: 40rem) 30vw, 60vw"
                className={styles.photo}
              />
              <figcaption className={styles.caption}>{moment.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className={styles.more}>
        <Button href={href} variant="secondary">
          {linkLabel}
        </Button>
      </div>
    </Section>
  );
}
