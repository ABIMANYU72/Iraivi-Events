import type { ReactNode } from "react";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { SectionHeader } from "./SectionHeader";
import styles from "./TestimonialsStrip.module.css";

export type TestimonialData = {
  quote: string;
  author: string;
  context?: string;
  photo?: ReactNode;
};

type TestimonialsStripProps = {
  heading: string;
  items: TestimonialData[];
  subheading?: string;
  ornament?: boolean;
  divider?: "ornament" | "sprig";
  variant?: SectionVariant;
};

/** Renders nothing while there are no testimonials, so no empty heading appears. */
export function TestimonialsStrip({
  heading,
  items,
  subheading,
  ornament,
  divider,
  variant = "sandal",
}: TestimonialsStripProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy="testimonials-heading">
      <SectionHeader
        divider={divider}
        id="testimonials-heading"
        heading={heading}
        subheading={subheading}
        ornament={ornament}
      />
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={`${item.author}-${item.quote.slice(0, 20)}`}>
            <TestimonialCard {...item} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
