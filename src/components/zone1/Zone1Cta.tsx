import { EnquiryForm, type EnquiryCopyOverrides } from "@/components/forms/EnquiryForm";
import { GrainOverlay } from "@/components/graphics/GrainOverlay";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SparkleDots } from "@/components/graphics/SparkleDots";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { WaveBand } from "@/components/ui/ornaments/WaveBand";
import styles from "./Zone1Cta.module.css";

type Zone1CtaProps = {
  /** Section ID from docs/Content.md, for example "z1.home.cta" */
  section: string;
  heading: string;
  text: string;
  /** Quiet line next to the heading, for example "Prefer to talk? Call ..." */
  sideNote?: string;
  source: string;
  eventTypeOptions: string[];
  id?: string;
  /** "split": text on the left, form on the right. "centered": big buttons, form below. */
  layout?: "split" | "centered";
  /** Big buttons for the centred layout */
  actions?: Array<{ label: string; href: string; variant: ButtonVariant }>;
  /** Background of the section above, so the scalloped edge matches it */
  edge?: "ivory" | "sandal";
  copy?: EnquiryCopyOverrides;
};

/**
 * The closing call to action for Zone 1: a maroon band with film grain, an outline lotus, three
 * twinkling sparkles and a scalloped top edge. The enquiry form sits on an ivory card.
 */
export function Zone1Cta({
  section,
  heading,
  text,
  sideNote,
  source,
  eventTypeOptions,
  id = "enquiry",
  layout = "split",
  actions = [],
  edge = "ivory",
  copy,
}: Zone1CtaProps) {
  const headingId = `${id}-heading`;
  const form = <EnquiryForm eventTypeOptions={eventTypeOptions} source={source} copy={copy} />;
  return (
    <div className={styles.wrap} data-edge={edge}>
      <div className={styles.edge} aria-hidden="true">
        <WaveBand variant="scalloped" flip />
      </div>
      <Section
        variant="maroon"
        id={id}
        labelledBy={headingId}
        dataSection={section}
        className={styles.band}
      >
        <GrainOverlay opacity={0.05} />
        <LotusLine className={styles.lotus} strokeWidth={1.2} />
        <SparkleDots />
        <div className={styles.content} data-layout={layout}>
          {layout === "split" ? (
            <>
              <div className={styles.text}>
                <SectionHeader id={headingId} heading={heading} subheading={text} align="start" />
                {sideNote ? <p className={styles.sideNote}>{sideNote}</p> : null}
              </div>
              {form}
            </>
          ) : (
            <>
              <SectionHeader id={headingId} heading={heading} subheading={text} />
              {actions.length > 0 ? (
                <div className={styles.actions}>
                  {actions.map((action) => (
                    <Button key={action.href} href={action.href} variant={action.variant} arrow>
                      {action.label}
                    </Button>
                  ))}
                </div>
              ) : null}
              <div className={styles.formWrap}>{form}</div>
            </>
          )}
        </div>
      </Section>
    </div>
  );
}
