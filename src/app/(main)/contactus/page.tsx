import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { contactPage } from "@/content/main/contact";
import { enquiryContent } from "@/content/main/enquiry";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld/localBusiness";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./contact.module.css";

export const metadata: Metadata = buildMetadata({
  title: contactPage.seo.title,
  description: contactPage.seo.description,
  path: "/contactus",
});

export default function ContactPage() {
  const cards = contactPage.cards;

  return (
    <>
      <JsonLd
        data={[
          buildLocalBusinessJsonLd(),
          buildBreadcrumbJsonLd([{ name: contactPage.seo.title, path: "/contactus" }]),
        ]}
      />
      <Section variant="sandal" labelledBy="contact-title">
        <SectionHeader
          id="contact-title"
          level={1}
          heading={t(contactPage.title)}
          subheading={t(contactPage.intro)}
        />
        <ContactDetails
          cards={[
            {
              id: "call",
              label: t(cards.call),
              icon: <Phone aria-hidden="true" size={24} />,
              content: (
                <Button href={telHref} variant="primary">
                  {contact.phoneDisplay}
                </Button>
              ),
            },
            {
              id: "whatsapp",
              label: t(cards.whatsapp),
              icon: <MessageCircle aria-hidden="true" size={24} />,
              content: (
                <Button href={whatsappHref()} variant="whatsapp">
                  {t(cards.whatsappButton)}
                </Button>
              ),
            },
          ]}
        />
      </Section>

      <Section variant="ivory" labelledBy="contact-form-heading" narrow>
        <SectionHeader
          id="contact-form-heading"
          heading={t(contactPage.form.heading)}
          align="start"
        />
        <EnquiryForm
          eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
          source={contactPage.form.source}
        />
      </Section>

      <Section variant="sandal">
        <ContactDetails
          cards={[
            {
              id: "email",
              label: t(cards.email),
              icon: <Mail aria-hidden="true" size={24} />,
              content: <a href={`mailto:${contact.email}`}>{contact.email}</a>,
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
              id: "hours",
              label: t(cards.hours),
              icon: <Clock aria-hidden="true" size={24} />,
              content: <p>{contact.hours}</p>,
            },
          ]}
        />
      </Section>

      <Section variant="ivory" labelledBy="map-heading">
        <SectionHeader id="map-heading" heading={t(contactPage.map.heading)} />
        <MapEmbed
          src={contact.mapEmbedUrl}
          title={t(contactPage.map.title)}
          buttonLabel={t(contactPage.map.button)}
          note={t(contactPage.map.note)}
        />
      </Section>
    </>
  );
}
