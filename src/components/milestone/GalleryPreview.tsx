import { Stagger } from "@/components/motion/Stagger";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { hasManifestImage } from "@/lib/milestoneImages";
import styles from "./GalleryPreview.module.css";

type GalleryPreviewProps = {
  heading: string;
  subheading: string;
  buttonLabel: string;
  href: string;
  files: string[];
  imageAlt: string;
  variant?: SectionVariant;
};

/**
 * A bento photo grid: one large picture and four small ones in gold frames with corner ornaments.
 * The pictures appear one after another and zoom a little on hover. Files missing from the
 * manifest are skipped; the section hides when none are left.
 */
export function GalleryPreview({
  heading,
  subheading,
  buttonLabel,
  href,
  files,
  imageAlt,
  variant = "ivory",
}: GalleryPreviewProps) {
  const available = files.filter(hasManifestImage);
  if (available.length === 0) return null;
  return (
    <Section variant={variant} labelledBy="gallery-preview-heading" dataSection="z2.home.gallery">
      <SectionHeader
        id="gallery-preview-heading"
        heading={heading}
        subheading={subheading}
        ornament
      />
      <Stagger
        as="ul"
        itemAs="li"
        step={90}
        direction="scale"
        className={styles.grid}
        itemClassName={styles.cell}
      >
        {available.map((file, index) => (
          <div key={file} className={`image-frame ${styles.item}`} data-large={index === 0}>
            <ManifestPicture
              name={file}
              alt={imageAlt}
              sizes={
                index === 0 ? "(min-width: 64rem) 50vw, 100vw" : "(min-width: 64rem) 25vw, 50vw"
              }
            />
            <span className={styles.corner} aria-hidden="true" />
          </div>
        ))}
      </Stagger>
      <div className={styles.more}>
        <Button href={href} variant="secondary">
          {buttonLabel}
        </Button>
      </div>
    </Section>
  );
}
