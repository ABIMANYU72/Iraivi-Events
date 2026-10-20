import styles from "./StatsStrip.module.css";

export type StatItem = { value: string; label: string };

type StatsStripProps = {
  stats: StatItem[];
  /** Pass the flag value (SHOW_TRUST_STATS); the strip renders nothing when false or empty */
  enabled?: boolean;
};

export function StatsStrip({ stats, enabled = true }: StatsStripProps) {
  if (!enabled || stats.length === 0) return null;
  return (
    <dl className={styles.strip}>
      {stats.map((stat) => (
        <div key={stat.label} className={styles.item}>
          <dt className={styles.label}>{stat.label}</dt>
          <dd className={styles.value}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
