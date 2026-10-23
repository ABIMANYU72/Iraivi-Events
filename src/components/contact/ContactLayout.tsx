import type { ReactNode } from "react";
import { KolamTile } from "@/components/graphics/KolamTile";
import { LeafSprigCorner } from "@/components/graphics/LeafSprigCorner";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { MapCard } from "@/components/zone1/MapCard";
import { contact } from "@/config/contact";
import type { ZoneId } from "@/config/zones";
import { DetailsPanel, type DetailCard } from "./DetailsPanel";
import { NextSteps } from "./NextSteps";
import styles from "./ContactLayout.module.css";

export type ContactLayoutProps = {
  zone: ZoneId;
  /** The zone's frame: plain rounded, scalloped (Zone 2) or arched (Zone 3) */
  frame: "plain" | "scallop" | "arch";
  /** Section IDs from docs/Content.md (z1.contact.*, z2.contact.*, z3.contact.*) */
  sections: { form: string; cards: string; next: string; map: string };
  form: { heading: string; helper?: string; node: ReactNode };
  /** The zone's own details: Call and WhatsApp (emphasis) become tiles, the rest rows */
  cards: DetailCard[];
  cardsLabel: string;
  followLabel: string;
  next: { heading: string; steps: string[] };
  map: {
    heading: string;
    title: string;
    button: string;
    note: string;
    directions?: string;
    open?: string;
    ornament?: boolean;
    divider?: "ornament" | "sprig";
  };
};

/**
 * The Contact page below its hero, the same in every zone (each zone passes its details, copy and
 * frame). In order: the enquiry form card (58%) beside the maroon details panel (42%), the two the
 * same height from 1024px and stacked below it; the full-width "What happens next" section; and the
 * "Find us" map. The form section keeps id="enquiry".
 */
export function ContactLayout({
  zone,
  frame,
  sections,
  form,
  cards,
  cardsLabel,
  followLabel,
  next,
  map,
}: ContactLayoutProps) {
  return (
    <>
      <Section
        variant="ivory"
        id="enquiry"
        labelledBy="contact-form-heading"
        dataSection={sections.form}
        className={styles.section}
      >
        {zone === "milestone" ? (
          <div className={styles.kolam} aria-hidden="true">
            <KolamTile opacity={0.1} />
          </div>
        ) : null}
        <div className={styles.grid} data-frame={frame} data-zone-layout={zone}>
          <div className={styles.formCard}>
            {zone === "weddings" ? (
              <LeafSprigCorner corner="top-right" size={84} className={styles.sprig} />
            ) : null}
            <Heading level={2} size={2} id="contact-form-heading">
              {form.heading}
            </Heading>
            {form.helper ? <p className={styles.helper}>{form.helper}</p> : null}
            {form.node}
          </div>
          <DetailsPanel
            section={sections.cards}
            label={cardsLabel}
            followLabel={followLabel}
            zone={zone}
            frame={frame}
            cards={cards}
          />
        </div>
      </Section>

      <NextSteps
        section={sections.next}
        id="next-heading"
        heading={next.heading}
        steps={next.steps}
        zone={zone}
      />

      <Section
        variant="ivory"
        labelledBy="map-heading"
        dataSection={sections.map}
        className={styles.mapSection}
      >
        <SectionHeader
          id="map-heading"
          heading={map.heading}
          ornament={map.ornament}
          divider={map.divider}
        />
        <MapCard
          src={contact.mapEmbedUrl}
          title={map.title}
          buttonLabel={map.button}
          note={map.note}
          zone={zone}
          directionsLabel={map.directions}
          openLabel={map.open}
        />
      </Section>
    </>
  );
}
