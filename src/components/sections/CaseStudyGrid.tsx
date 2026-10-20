import { Reveal } from "@/components/motion/Reveal";
import { CaseStudyCard, type CaseStudyCardData } from "./CaseStudyCard";
import styles from "./CaseStudyGrid.module.css";

type CaseStudyGridProps = {
  items: CaseStudyCardData[];
  headingLevel?: 2 | 3;
  /**
   * "grid": equal rows (Zones 2 and 3). "masonry": columns of cards with varied illustration
   * heights, each card scaling in as it appears (Zone 1 Our Works). "arch": two columns of arch
   * cards, the second column sitting lower, each fading and scaling in (Zone 3 Our Works).
   */
  layout?: "grid" | "masonry" | "arch";
};

export function CaseStudyGrid({ items, headingLevel, layout = "grid" }: CaseStudyGridProps) {
  if (items.length === 0) return null;
  return (
    <ul className={styles.grid} data-layout={layout}>
      {items.map((item, index) => (
        <li key={item.href}>
          {layout === "arch" ? (
            <Reveal direction="scale" delay={(index % 2) * 120}>
              <CaseStudyCard {...item} headingLevel={headingLevel} frame="arch" />
            </Reveal>
          ) : layout === "masonry" ? (
            <Reveal direction="scale" delay={(index % 3) * 90}>
              <CaseStudyCard {...item} headingLevel={headingLevel} />
            </Reveal>
          ) : (
            <CaseStudyCard {...item} headingLevel={headingLevel} />
          )}
        </li>
      ))}
    </ul>
  );
}
