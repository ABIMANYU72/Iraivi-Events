import { CaseStudyCard, type CaseStudyCardData } from "./CaseStudyCard";
import styles from "./CaseStudyGrid.module.css";

export function CaseStudyGrid({ items }: { items: CaseStudyCardData[] }) {
  if (items.length === 0) return null;
  return (
    <ul className={styles.grid}>
      {items.map((item) => (
        <li key={item.href}>
          <CaseStudyCard {...item} />
        </li>
      ))}
    </ul>
  );
}
