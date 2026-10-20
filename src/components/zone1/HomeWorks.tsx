import { Button } from "@/components/ui/Button";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { CaseStudyCard, type CaseStudyCardData } from "@/components/sections/CaseStudyCard";
import { SectionHeader } from "@/components/sections/SectionHeader";
import styles from "./HomeWorks.module.css";
import { WorksCarousel } from "./WorksCarousel";

type HomeWorksProps = {
  section: string;
  heading: string;
  subheading?: string;
  linkLabel: string;
  href: string;
  items: CaseStudyCardData[];
  carouselLabels: {
    previous: string;
    next: string;
    pause: string;
    play: string;
    goTo: string;
  };
  variant?: SectionVariant;
  /** Zone 3: arch-framed illustrations and a sprig in the heading rule */
  frame?: "rounded" | "arch";
  divider?: "ornament" | "sprig";
};

/** Recent celebrations as a carousel of case study cards with illustrations. Hides when empty. */
export function HomeWorks({
  section,
  heading,
  subheading,
  linkLabel,
  href,
  items,
  carouselLabels,
  variant = "ivory",
  frame = "rounded",
  divider,
}: HomeWorksProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy="works-heading" dataSection={section}>
      <SectionHeader
        id="works-heading"
        heading={heading}
        subheading={subheading}
        divider={divider}
      />
      <WorksCarousel
        labelledBy="works-heading"
        labels={carouselLabels}
        slides={items.map((item) => (
          <CaseStudyCard key={item.href} {...item} frame={frame} />
        ))}
      />
      <div className={styles.more}>
        <Button href={href} variant="secondary" arrow>
          {linkLabel}
        </Button>
      </div>
    </Section>
  );
}
