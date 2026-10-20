import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { GrainOverlay } from "@/components/graphics/GrainOverlay";
import { KolamBorder } from "@/components/graphics/KolamBorder";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section } from "@/components/ui/Section";
import { milestoneHome } from "@/content/milestone/home";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import { t } from "@/lib/utils";
import { ContactAside } from "./ContactAside";
import styles from "./MilestoneCta.module.css";

type MilestoneCtaProps = {
  /** Section ID from docs/Content.md, for example "z2.home.contact" */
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
 * The closing enquiry band for Zone 2: deep maroon with film grain, the contact photo as a soft
 * overlay, a kolam border along the top and a gold diya. Phone and address on the left, the form on
 * the right.
 */
export function MilestoneCta({
  section,
  heading,
  text,
  source,
  lead,
  id = "enquiry",
}: MilestoneCtaProps) {
  const headingId = `${id}-heading`;
  const image = milestoneHome.contact.image;
  return (
    <Section variant="maroon" id={id} labelledBy={headingId} dataSection={section}>
      <div className={styles.photo} aria-hidden="true">
        <ManifestPicture name={image.file} alt="" decorative sizes="100vw" />
      </div>
      <GrainOverlay opacity={0.05} />
      <KolamBorder className={styles.kolam} />
      <div className={styles.split}>
        <div className={styles.aside}>
          <DiyaGlow size={56} className={styles.diya} />
          <SectionHeader id={headingId} heading={heading} subheading={text} ornament />
          <ContactAside />
        </div>
        <div className={styles.formWrap}>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
          <EnquiryForm
            eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((option) => t(option))}
            source={source}
            showGuestCount
            copy={milestoneEnquiry.copy}
          />
        </div>
      </div>
    </Section>
  );
}
