import { Button } from "@/components/ui/Button";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "@/components/sections/SectionHeader";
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

/** A five-image strip. Files missing from the manifest are skipped; hides when none are left. */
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
    <Section variant={variant} labelledBy="gallery-preview-heading">
      <SectionHeader
        id="gallery-preview-heading"
        heading={heading}
        subheading={subheading}
        ornament
      />
      <ul className={styles.grid}>
        {available.map((file) => (
          <li key={file} className={`image-frame ${styles.item}`}>
            <ManifestPicture
              name={file}
              alt={imageAlt}
              sizes="(min-width: 64rem) 20vw, (min-width: 40rem) 33vw, 50vw"
            />
          </li>
        ))}
      </ul>
      <div className={styles.more}>
        <Button href={href} variant="secondary">
          {buttonLabel}
        </Button>
      </div>
    </Section>
  );
}
