import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./AboutBlock.module.css";

type AboutBlockProps = {
  /** Home uses a level-2 "About Us" heading; the About page supplies its own H1 and omits it */
  heading?: string;
  headingId?: string;
  tagline: string;
  points: Array<{ title: string; text: string }>;
  image: { file: string; alt: string };
  call?: { label: string; href: string };
  /** Heading level of the three points: 3 under the home "About Us" h2, 2 under the page h1 */
  pointsLevel?: 2 | 3;
  variant?: SectionVariant;
};

export function AboutBlock({
  heading,
  headingId = "about-heading",
  tagline,
  points,
  image,
  call,
  pointsLevel = 3,
  variant = "ivory",
}: AboutBlockProps) {
  return (
    <Section variant={variant} labelledBy={heading ? headingId : undefined}>
      <div className={styles.grid}>
        <div className={`image-frame ${styles.media}`}>
          <ManifestPicture
            name={image.file}
            alt={image.alt}
            sizes="(min-width: 48rem) 40vw, 100vw"
          />
        </div>
        <div>
          {heading ? (
            <Heading level={2} id={headingId}>
              {heading}
            </Heading>
          ) : null}
          <p className={styles.tagline}>{tagline}</p>
          {points.map((point) => (
            <div key={point.title}>
              <Heading level={pointsLevel} size={3}>
                {point.title}
              </Heading>
              <p>{point.text}</p>
            </div>
          ))}
          {call ? (
            <Button href={call.href} variant="secondary">
              {call.label}
            </Button>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
