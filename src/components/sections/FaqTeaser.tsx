import type { ReactNode } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./FaqTeaser.module.css";

export type FaqTeaserItem = { id: string; question: string; answer: string };

type FaqTeaserProps = {
  heading: string;
  linkLabel: string;
  href: string;
  items: FaqTeaserItem[];
  divider?: "ornament" | "sprig";
  variant?: SectionVariant;
  /** "split": heading and link on the left, a plus-style accordion on the right (Zone 1) */
  layout?: "stacked" | "split";
  /** Section ID from docs/Content.md */
  section?: string;
  /** Drawn above the heading in the split layout instead of the question mark (Zone 2 uses a temple bell) */
  icon?: ReactNode;
};

export function FaqTeaser({
  heading,
  linkLabel,
  href,
  items,
  divider,
  variant = "ivory",
  layout = "stacked",
  section,
  icon,
}: FaqTeaserProps) {
  if (items.length === 0) return null;
  const accordion = (
    <Accordion
      variant={layout === "split" ? "plus" : "chevron"}
      items={items.map((item) => ({
        id: `teaser-${item.id}`,
        title: item.question,
        content: <p>{item.answer}</p>,
      }))}
    />
  );

  if (layout === "split") {
    return (
      <Section variant={variant} labelledBy="faq-teaser-heading" dataSection={section}>
        <div className={styles.split}>
          <div className={styles.left}>
            {icon ? (
              <div className={styles.iconSlot}>{icon}</div>
            ) : (
              <span className={styles.question} aria-hidden="true">
                ?
              </span>
            )}
            <SectionHeader id="faq-teaser-heading" heading={heading} align="start" />
            <Button href={href} variant="secondary" arrow>
              {linkLabel}
            </Button>
          </div>
          <div>{accordion}</div>
        </div>
      </Section>
    );
  }

  return (
    <Section variant={variant} labelledBy="faq-teaser-heading" dataSection={section} narrow>
      <SectionHeader divider={divider} id="faq-teaser-heading" heading={heading} />
      {accordion}
      <div className={styles.more}>
        <Button href={href} variant="secondary">
          {linkLabel}
        </Button>
      </div>
    </Section>
  );
}
