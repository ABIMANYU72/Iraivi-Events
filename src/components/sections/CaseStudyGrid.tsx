import { CaseStudyCard, type CaseStudyCardData } from "./CaseStudyCard";
import styles from "./CaseStudyGrid.module.css";

type CaseStudyGridProps = { items: CaseStudyCardData[]; headingLevel?: 2 | 3 };

export function CaseStudyGrid({ items, headingLevel }: CaseStudyGridProps) {
  if (items.length === 0) return null;
  return (
    <ul className={styles.grid}>
      {items.map((item) => (
        <li key={item.href}>
          <CaseStudyCard {...item} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
