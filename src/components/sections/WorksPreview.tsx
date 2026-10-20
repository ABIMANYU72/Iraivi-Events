import { Button } from "@/components/ui/Button";
import { Section, type SectionVariant } from "@/components/ui/Section";
import type { CaseStudyCardData } from "./CaseStudyCard";
import { CaseStudyGrid } from "./CaseStudyGrid";
import { SectionHeader } from "./SectionHeader";
import styles from "./WorksPreview.module.css";

type WorksPreviewProps = {
  heading: string;
  subheading?: string;
  linkLabel: string;
  href: string;
  items: CaseStudyCardData[];
  divider?: "ornament" | "sprig";
  variant?: SectionVariant;
};

/** Hides itself when there is nothing to show. */
export function WorksPreview({
  heading,
  subheading,
  linkLabel,
  href,
  items,
  divider,
  variant = "ivory",
}: WorksPreviewProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy="works-heading">
      <SectionHeader
        divider={divider}
        id="works-heading"
        heading={heading}
        subheading={subheading}
      />
      <CaseStudyGrid items={items} />
      <div className={styles.more}>
        <Button href={href} variant="secondary">
          {linkLabel}
        </Button>
      </div>
    </Section>
  );
}
