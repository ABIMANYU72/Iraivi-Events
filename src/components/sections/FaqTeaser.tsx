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
};

export function FaqTeaser({
  heading,
  linkLabel,
  href,
  items,
  divider,
  variant = "ivory",
}: FaqTeaserProps) {
  if (items.length === 0) return null;
  return (
    <Section variant={variant} labelledBy="faq-teaser-heading" narrow>
      <SectionHeader divider={divider} id="faq-teaser-heading" heading={heading} />
      <Accordion
        items={items.map((item) => ({
          id: `teaser-${item.id}`,
          title: item.question,
          content: <p>{item.answer}</p>,
        }))}
      />
      <div className={styles.more}>
        <Button href={href} variant="secondary">
          {linkLabel}
        </Button>
      </div>
    </Section>
  );
}
