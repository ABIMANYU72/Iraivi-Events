import { GrainOverlay } from "@/components/graphics/GrainOverlay";
import { Section } from "@/components/ui/Section";
import { StatsStrip, type StatItem } from "@/components/ui/StatsStrip";
import styles from "./StatsBand.module.css";

type StatsBandProps = {
  /** Section ID from docs/Content.md, for example "z2.about.stats" */
  section: string;
  stats: StatItem[];
  enabled: boolean;
};

/** A slim maroon band with the three figures spread across it. Hidden when the stats flag is off. */
export function StatsBand({ section, stats, enabled }: StatsBandProps) {
  if (!enabled || stats.length === 0) return null;
  return (
    <Section variant="maroon" dataSection={section} className={styles.band}>
      <GrainOverlay opacity={0.05} />
      <div className={styles.inner}>
        <StatsStrip stats={stats} enabled layout="band" />
      </div>
    </Section>
  );
}
