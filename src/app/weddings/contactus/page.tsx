import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { ContactLayout } from "@/components/contact/ContactLayout";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { BigPhone } from "@/components/zone1/BigPhone";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { WEDDINGS_BASE, weddings } from "@/config/weddings";
import { weddingsContactPage as page } from "@/content/weddings/contact";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import { weddingStages } from "@/content/weddings/home";
import type { EnquiryQueryOptions } from "@/lib/enquiryQuery";
import { buildWeddingsLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./contact.module.css";

export const metadata: Metadata = buildMetadata({
  title: page.seo.title,
  description: page.seo.description,
  path: `${WEDDINGS_BASE}/contactus`,
});

/** What the address query may prefill: the stage chosen on a "Plan this" button. */
const queryOptions: EnquiryQueryOptions = {
  eventTypes: Object.fromEntries(weddingStages.map((stage) => [stage.id, t(stage.eventType)])),
};

export default function WeddingsContactPage() {
  const cards = page.cards;

  return (
    <>
      <JsonLd
        data={[
          buildWeddingsLocalBusinessJsonLd(),
          buildWeddingsBreadcrumb([{ name: page.seo.title, path: `${WEDDINGS_BASE}/contactus` }]),
        ]}
      />
      <PageHero
        section="z3.contact.hero"
        id="contact-title"
        title={t(page.title)}
        intro={t(page.intro)}
        decor="garland"
      >
        <BigPhone display={contact.phoneDisplay} href={telHref} />
      </PageHero>

      <ContactLayout
        zone="weddings"
        frame="arch"
        sections={{
          form: "z3.contact.form",
          cards: "z3.contact.cards",
          next: "z3.contact.next",
          map: "z3.contact.map",
        }}
        cardsLabel={t(page.title)}
        followLabel={t(page.cards.follow)}
        form={{
          heading: t(page.form.heading),
          helper: t(page.form.helper),
          node: (
            <EnquiryForm
              bare
              eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
              source={page.form.source}
              showGuestCount
              showVenueStatus
              showServiceInterest
              queryOptions={queryOptions}
              copy={weddingsEnquiry.copy}
            />
          ),
        }}
        cards={[
          {
            id: "call",
            label: t(cards.call),
            icon: <Phone aria-hidden="true" size={28} />,
            emphasis: true,
            content: (
              <Button href={telHref} variant="primary">
                {contact.phoneDisplay}
              </Button>
            ),
          },
          {
            id: "whatsapp",
            label: t(cards.whatsapp),
            icon: <MessageCircle aria-hidden="true" size={28} />,
            emphasis: true,
            content: (
              <Button href={whatsappHref(weddings.whatsappMessage)} variant="whatsapp">
                {t(cards.whatsappButton)}
              </Button>
            ),
          },
          {
            id: "visit",
            label: t(cards.visit),
            icon: <MapPin aria-hidden="true" size={24} />,
            content: (
              <address className={styles.address}>
                {contact.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            ),
          },
        ]}
        next={{
          heading: t(page.next.heading),
          steps: page.next.steps.map((step) => t(step)),
          numbered: true,
          tone: "teal",
          lamp: false,
        }}
        map={{
          heading: t(page.map.heading),
          title: t(page.map.title),
          button: t(page.map.button),
          note: t(page.map.note),
          directions: t(page.map.directions),
          open: t(page.map.open),

          divider: "sprig",
        }}
      />
    </>
  );
}
