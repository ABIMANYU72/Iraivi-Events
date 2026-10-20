import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./CtaBand.module.css";

type CtaBandProps = {
  heading: string;
  text: string;
  source: string;
  eventTypeOptions: string[];
  /** Anchor id; the home page hero links to #enquiry */
  id?: string;
};

export function CtaBand({ heading, text, source, eventTypeOptions, id = "enquiry" }: CtaBandProps) {
  const headingId = `${id}-heading`;
  return (
    <Section variant="maroon" id={id} labelledBy={headingId}>
      <div className={styles.inner}>
        <SectionHeader id={headingId} heading={heading} subheading={text} />
        <EnquiryForm eventTypeOptions={eventTypeOptions} source={source} />
      </div>
    </Section>
  );
}
