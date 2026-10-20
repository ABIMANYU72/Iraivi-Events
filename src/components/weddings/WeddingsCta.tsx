import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ConfettiDots } from "@/components/graphics/ConfettiDots";
import { GarlandLine } from "@/components/graphics/GarlandLine";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import { t } from "@/lib/utils";
import styles from "./WeddingsCta.module.css";

type WeddingsCtaProps = {
  /** Section ID from docs/Content.md, for example "z3.home.cta" */
  section: string;
  heading: string;
  text: string;
  source: string;
  /** Short line above the form */
  lead?: string;
  /** Anchor id; the hero button links to #enquiry */
  id?: string;
};

/**
 * The closing enquiry band for Zone 3: deep maroon with scattered rose-gold and teal dots, a flower
 * garland along the top edge that sways very slightly, a centred heading and the form. The services
 * of interest are chips that you toggle, each with a springy check.
 */
export function WeddingsCta({
  section,
  heading,
  text,
  source,
  lead,
  id = "enquiry",
}: WeddingsCtaProps) {
  const headingId = `${id}-heading`;
  return (
    <Section
      variant="maroon"
      id={id}
      labelledBy={headingId}
      dataSection={section}
      className={styles.band}
    >
      <div className={styles.garland} aria-hidden="true">
        <GarlandLine />
      </div>
      <ConfettiDots />
      <div className={styles.inner}>
        <SectionHeader divider="sprig" id={headingId} heading={heading} subheading={text} />
        {lead ? <p className={styles.lead}>{lead}</p> : null}
        <EnquiryForm
          eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
          source={source}
          showGuestCount
          showVenueStatus
          showServiceInterest
          copy={weddingsEnquiry.copy}
        />
      </div>
    </Section>
  );
}
