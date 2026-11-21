import { KolamTile } from "@/components/graphics/KolamTile";
import { ScallopBorder } from "@/components/graphics/ScallopBorder";
import { CurtainWipe } from "@/components/motion/CurtainWipe";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section } from "@/components/ui/Section";
import { StatsStrip, type StatItem } from "@/components/ui/StatsStrip";
import { AboutTabs } from "./AboutTabs";
import styles from "./TrustBlock.module.css";

type TrustBlockProps = {
  /** The "About Us" heading, tagline and tabs that sit beside the photo */
  heading: string;
  tagline: string;
  points: Array<{ title: string; text: string }>;
  call?: { label: string; href: string };
  image: { file: string; alt: string };
  stats: StatItem[];
  showStats: boolean;
};

/**
 * Ivory band right under the hero: the photo in a scalloped frame (a sandal curtain slides off it
 * as it comes into view) beside "About Us" (tagline, Approach / Commitment / Experience tabs), the
 * three large figures that count up, and the call button.
 */
export function TrustBlock({
  heading,
  tagline,
  points,
  call,
  image,
  stats,
  showStats,
}: TrustBlockProps) {
  return (
    <Section variant="ivory" labelledBy="trust-heading" dataSection="z2.home.trust">
      <KolamTile opacity={0.05} />
      <div className={styles.grid}>
        <div className={styles.media}>
          <ScallopBorder aspectRatio="4 / 3">
            <CurtainWipe className={styles.wipe}>
              <ManifestPicture
                name={image.file}
                alt={image.alt}
                sizes="(min-width: 48rem) 40vw, 100vw"
              />
            </CurtainWipe>
          </ScallopBorder>
        </div>
        <Reveal direction="left" distance={28}>
          <Heading level={2} id="trust-heading">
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
          <StatsStrip stats={stats} enabled={showStats} />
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
