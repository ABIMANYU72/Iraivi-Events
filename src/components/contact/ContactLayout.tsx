import { Share2 } from "lucide-react";
import type { ReactNode } from "react";
import { KolamTile } from "@/components/graphics/KolamTile";
import { LeafSprigCorner } from "@/components/graphics/LeafSprigCorner";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { MapCard } from "@/components/zone1/MapCard";
import { ContactQuick, type QuickCard } from "@/components/zone1/ContactQuick";
import { NextStepper } from "@/components/zone1/NextStepper";
import { contact } from "@/config/contact";
import type { ZoneId } from "@/config/zones";
import styles from "./ContactLayout.module.css";

export type ContactLayoutProps = {
  zone: ZoneId;
  /** The zone's frame: plain rounded, scalloped (Zone 2) or arched (Zone 3) */
  frame: "plain" | "scallop" | "arch";
  /** Section IDs from docs/Content.md (z1.contact.*, z2.contact.*, z3.contact.*) */
  sections: { form: string; cards: string; next: string; map: string };
  form: { heading: string; helper?: string; node: ReactNode };
  /** The zone's own detail cards (Call, WhatsApp, Visit ...); "Follow us" is added after them */
  cards: QuickCard[];
  cardsLabel: string;
  followLabel: string;
  next: {
    heading: string;
    steps: string[];
    numbered?: boolean;
    lamp?: boolean;
    tone?: "gold" | "teal";
  };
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
 * The Contact page below its hero, the same in every zone (each zone passes its cards, copy and
 * frame): the enquiry form in one large card on the left (58%), the detail cards, "Follow us" and
 * "What happens next" stacked on the right (42%); below 1024px a single column with the form first.
 * Underneath, the full-width "Find us" map. The form section keeps id="enquiry".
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
  const followCard: QuickCard = {
    id: "follow",
    label: followLabel,
    icon: <Share2 aria-hidden="true" size={24} />,
    content: (
      <ul className={styles.social}>
        {contact.social.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className={styles.socialLink}
            >
              <SocialIcon label={item.label} />
            </a>
          </li>
        ))}
      </ul>
    ),
  };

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
          <div className={styles.details}>
            <ContactQuick section={sections.cards} label={cardsLabel} cards={cards} />
            <div className={styles.follow}>
              <ContactQuick label={followLabel} cards={[followCard]} />
            </div>
            <NextStepper
              section={sections.next}
              id="next-heading"
              heading={next.heading}
              steps={next.steps}
              numbered={next.numbered}
              lamp={next.lamp}
              tone={next.tone}
            />
          </div>
        </div>
      </Section>

      <Section variant="sandal" labelledBy="map-heading" dataSection={sections.map}>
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
