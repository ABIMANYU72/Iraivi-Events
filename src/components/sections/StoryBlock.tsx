import { Section, type SectionVariant } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";

type StoryBlockProps = {
  id: string;
  heading: string;
  paragraphs: string[];
  variant?: SectionVariant;
};

/** Narrow reading column: heading plus one or more paragraphs. */
export function StoryBlock({ id, heading, paragraphs, variant = "ivory" }: StoryBlockProps) {
  if (paragraphs.length === 0) return null;
  return (
    <Section variant={variant} labelledBy={id} narrow>
      <SectionHeader id={id} heading={heading} align="start" />
      {paragraphs.map((text) => (
        <p key={text.slice(0, 40)}>{text}</p>
      ))}
    </Section>
  );
}
