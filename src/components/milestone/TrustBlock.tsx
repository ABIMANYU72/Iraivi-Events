import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { ScallopBorder } from "@/components/graphics/ScallopBorder";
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

export function TrustBlock({ heading, text, image, stats, showStats }: TrustBlockProps) {
  return (
    <Section variant="ivory" labelledBy="trust-heading">
      <div className={styles.grid}>
        <div className={styles.media}>
          <ScallopBorder aspectRatio="4 / 3">
            <ManifestPicture
              name={image.file}
              alt={image.alt}
              sizes="(min-width: 48rem) 40vw, 100vw"
            />
          </ScallopBorder>
        </div>
        <div>
          <Heading level={2} id="trust-heading">
            {heading}
          </Heading>
          <p>{text}</p>
          <StatsStrip stats={stats} enabled={showStats} />
        </div>
      </div>
    </Section>
  );
}
