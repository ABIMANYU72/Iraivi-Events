import { KolamTile } from "@/components/graphics/KolamTile";
import { ScallopBorder } from "@/components/graphics/ScallopBorder";
import { CurtainWipe } from "@/components/motion/CurtainWipe";
import { Reveal } from "@/components/motion/Reveal";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section } from "@/components/ui/Section";
import { StatsStrip, type StatItem } from "@/components/ui/StatsStrip";
import styles from "./TrustBlock.module.css";

type TrustBlockProps = {
  heading: string;
  text: string;
  image: { file: string; alt: string };
  stats: StatItem[];
  showStats: boolean;
};

/**
 * Ivory band: the trust photo in a scalloped frame (a sandal curtain slides off it as it comes into
 * view) beside the text and three large figures that count up.
 */
export function TrustBlock({ heading, text, image, stats, showStats }: TrustBlockProps) {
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
          <p>{text}</p>
          <StatsStrip stats={stats} enabled={showStats} />
        </Reveal>
      </div>
    </Section>
  );
}
