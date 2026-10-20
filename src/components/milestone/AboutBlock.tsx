import { ArchPortal } from "@/components/graphics/ArchPortal";
import { FloatLoop } from "@/components/motion/FloatLoop";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { LotusMark } from "@/components/ui/ornaments/LotusMark";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { AboutTabs } from "./AboutTabs";
import styles from "./AboutBlock.module.css";

type AboutBlockProps = {
  heading: string;
  headingId?: string;
  tagline: string;
  points: Array<{ title: string; text: string }>;
  image: { file: string; alt: string };
  call?: { label: string; href: string };
  variant?: SectionVariant;
};

/**
 * Home "About Us": the ceremony photo in a tall temple arch with a floating gold lotus badge, and
 * the three points (Approach, Commitment, Experience) as a set of tabs.
 */
export function AboutBlock({
  heading,
  headingId = "about-heading",
  tagline,
  points,
  image,
  call,
  variant = "ivory",
}: AboutBlockProps) {
  return (
    <Section variant={variant} labelledBy={headingId} dataSection="z2.home.about">
      <div className={styles.grid}>
        <div className={styles.media}>
          <ArchPortal aspectRatio="3 / 4">
            <ManifestPicture
              name={image.file}
              alt={image.alt}
              sizes="(min-width: 48rem) 40vw, 90vw"
              className={styles.photo}
            />
          </ArchPortal>
          <FloatLoop className={styles.badge} distance={8} seconds={7}>
            <span className={styles.badgeInner}>
              <LotusMark size={34} />
            </span>
          </FloatLoop>
        </div>
        <Reveal direction="left" distance={28}>
          <Heading level={2} id={headingId}>
            {heading}
          </Heading>
          <p className={styles.tagline}>{tagline}</p>
          <AboutTabs
            label={heading}
            tabs={points.map((point, index) => ({
              id: `p${index}`,
              title: point.title,
              text: point.text,
            }))}
          />
          {call ? (
            <div className={styles.call}>
              <Button href={call.href} variant="secondary">
                {call.label}
              </Button>
            </div>
          ) : null}
        </Reveal>
      </div>
    </Section>
  );
}
