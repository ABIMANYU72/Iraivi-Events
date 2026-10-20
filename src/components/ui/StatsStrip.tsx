import { Counter } from "@/components/motion/Counter";
import styles from "./StatsStrip.module.css";

export type StatItem = { value: string; label: string };

type StatsStripProps = {
  stats: StatItem[];
  /** Pass the flag value (SHOW_TRUST_STATS); the strip renders nothing when false or empty */
  enabled?: boolean;
  /** "band": evenly spread and centred, for a slim band across the page */
  layout?: "inline" | "band";
};

/** A value such as "250+" or "100%" becomes a number that counts up; anything else is shown as written. */
function renderValue(value: string) {
  const match = /^(\d+)(\D*)$/.exec(value.trim());
  if (!match?.[1]) return value;
  return <Counter to={Number(match[1])} suffix={match[2] ?? ""} />;
}

export function StatsStrip({ stats, enabled = true, layout = "inline" }: StatsStripProps) {
  if (!enabled || stats.length === 0) return null;
  return (
    <dl className={styles.strip} data-layout={layout}>
      {stats.map((stat) => (
        <div key={stat.label} className={styles.item}>
          <dt className={styles.label}>{stat.label}</dt>
          <dd className={styles.value}>{renderValue(stat.value)}</dd>
        </div>
      ))}
    </dl>
  );
}
