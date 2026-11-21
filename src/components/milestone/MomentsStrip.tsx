import { Marquee } from "@/components/motion/Marquee";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section, type SectionVariant } from "@/components/ui/Section";
import styles from "./MomentsStrip.module.css";

export type Moment = { src: string; width: number; height: number; alt: string };

type MomentsStripProps = {
  heading: string;
  subheading: string;
  linkLabel: string;
  href: string;
  moments: Moment[];
  variant?: SectionVariant;
};

function Slide({ moment }: { moment: Moment }) {
  return (
    <figure className={`image-frame ${styles.figure}`}>
      <ManifestPicture
        image={{ src: moment.src, width: moment.width, height: moment.height }}
        alt={moment.alt}
        sizes="240px"
        className={styles.photo}
      />
    </figure>
  );
}

/**
 * Photos from the Celebrations page with their function names on a gradient, in two slow ribbons that run in opposite
 * directions. They pause on hover and focus; with reduced motion they become a still, wrapping list.
 */
export function MomentsStrip({
  heading,
  subheading,
  linkLabel,
  href,
  moments,
  variant = "sandal",
}: MomentsStripProps) {
  const available = moments;
  if (available.length === 0) return null;
  const half = Math.ceil(available.length / 2);
  const rows = [available.slice(0, half), available.slice(half)].filter((row) => row.length > 0);
  return (
    <Section variant={variant} labelledBy="moments-heading" dataSection="z2.home.moments">
      <SectionHeader id="moments-heading" heading={heading} subheading={subheading} ornament />
      <div className={styles.rows}>
        {rows.map((row, index) => (
          <Marquee
            key={index}
            label={heading}
            seconds={index === 0 ? 40 : 55}
            direction={index === 0 ? "left" : "right"}
          >
            {row.map((moment) => (
              <Slide key={moment.src} moment={moment} />
            ))}
          </Marquee>
        ))}
      </div>
      <div className={styles.more}>
        <Button href={href} variant="secondary">
          {linkLabel}
        </Button>
      </div>
    </Section>
  );
}
