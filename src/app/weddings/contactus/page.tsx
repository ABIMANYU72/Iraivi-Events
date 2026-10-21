import { MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { FormSplit } from "@/components/sections/FormSplit";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ArchScene } from "@/components/weddings/ArchScene";
import { BigPhone } from "@/components/zone1/BigPhone";
import { ContactQuick } from "@/components/zone1/ContactQuick";
import { MapCard } from "@/components/zone1/MapCard";
import { NextStepper } from "@/components/zone1/NextStepper";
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

      <ContactQuick
        section="z3.contact.cards"
        label={t(page.title)}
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
          {
            id: "follow",
            label: t(cards.follow),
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
          },
        ]}
      />

      <Section
        variant="ivory"
        id="enquiry"
        labelledBy="contact-form-heading"
        dataSection="z3.contact.form"
      >
        <SectionHeader divider="sprig" id="contact-form-heading" heading={t(page.form.heading)} />
        <FormSplit
          helper={t(page.form.helper)}
          form={
            <EnquiryForm
              eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
              source={page.form.source}
              showGuestCount
              showVenueStatus
              showServiceInterest
              queryOptions={queryOptions}
              copy={weddingsEnquiry.copy}
            />
          }
          aside={
            <div className={styles.aside}>
              <NextStepper
                section="z3.contact.next"
                id="next-heading"
                heading={t(page.next.heading)}
                steps={page.next.steps.map((step) => t(step))}
                numbered
                lamp={false}
                tone="teal"
              />
              <ArchScene scene="mandapam" className={styles.arch} />
            </div>
          }
        />
      </Section>

      <Section variant="sandal" labelledBy="map-heading" dataSection="z3.contact.map">
        <SectionHeader divider="sprig" id="map-heading" heading={t(page.map.heading)} />
        <MapCard
          src={contact.mapEmbedUrl}
          title={t(page.map.title)}
          buttonLabel={t(page.map.button)}
          note={t(page.map.note)}
        />
      </Section>
    </>
  );
}
