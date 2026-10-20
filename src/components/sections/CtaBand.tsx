import type { ReactNode } from "react";
import { EnquiryForm, type EnquiryCopyOverrides } from "@/components/forms/EnquiryForm";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "./SectionHeader";
import styles from "./CtaBand.module.css";

type CtaBandProps = {
  heading: string;
  text: string;
  source: string;
  eventTypeOptions: string[];
  /** Anchor id; the hero button links to #enquiry */
  id?: string;
  /** Zone 2: guest count field, wording, ornament heading, and extra content beside the form */
  showGuestCount?: boolean;
  showVenueStatus?: boolean;
  showServiceInterest?: boolean;
  copy?: EnquiryCopyOverrides;
  ornament?: boolean;
  aside?: ReactNode;
};

export function CtaBand({
  heading,
  text,
  source,
  eventTypeOptions,
  id = "enquiry",
  showGuestCount,
  showVenueStatus,
  showServiceInterest,
  copy,
  ornament,
  aside,
}: CtaBandProps) {
  const headingId = `${id}-heading`;
  const form = (
    <EnquiryForm
      eventTypeOptions={eventTypeOptions}
      source={source}
      showGuestCount={showGuestCount}
      showVenueStatus={showVenueStatus}
      showServiceInterest={showServiceInterest}
      copy={copy}
    />
  );
  return (
    <Section variant="maroon" id={id} labelledBy={headingId}>
      <div className={aside ? styles.split : styles.inner}>
        {aside ? (
          <>
            <div className={styles.aside}>
              <SectionHeader
                id={headingId}
                heading={heading}
                subheading={text}
                ornament={ornament}
              />
              {aside}
            </div>
            {form}
          </>
        ) : (
          <>
            <SectionHeader id={headingId} heading={heading} subheading={text} ornament={ornament} />
            {form}
          </>
        )}
      </div>
    </Section>
  );
}
