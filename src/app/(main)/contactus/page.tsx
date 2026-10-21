import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { FormSplit } from "@/components/sections/FormSplit";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { BigPhone } from "@/components/zone1/BigPhone";
import { ContactQuick } from "@/components/zone1/ContactQuick";
import { MapCard } from "@/components/zone1/MapCard";
import { NextStepper } from "@/components/zone1/NextStepper";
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
  const hints = contactPage.hints;

  return (
    <>
      <JsonLd
        data={[
          buildLocalBusinessJsonLd(),
          buildBreadcrumbJsonLd([{ name: contactPage.seo.title, path: "/contactus" }]),
        ]}
      />
      <PageHero
        section="z1.contact.hero"
        id="contact-title"
        title={t(contactPage.title)}
        intro={t(contactPage.intro)}
      >
        <BigPhone display={contact.phoneDisplay} href={telHref} />
      </PageHero>

      <ContactQuick
        section="z1.contact.quick"
        label={t(contactPage.title)}
        cards={[
          {
            id: "call",
            label: t(cards.call),
            hint: t(hints.call),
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
            hint: t(hints.whatsapp),
            icon: <MessageCircle aria-hidden="true" size={28} />,
            emphasis: true,
            content: (
              <Button href={whatsappHref()} variant="whatsapp">
                {t(cards.whatsappButton)}
              </Button>
            ),
          },
          {
            id: "email",
            label: t(cards.email),
            hint: t(hints.email),
            icon: <Mail aria-hidden="true" size={24} />,
            content: <a href={`mailto:${contact.email}`}>{contact.email}</a>,
          },
          {
            id: "visit",
            label: t(cards.visit),
            hint: t(hints.visit),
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

      <Section
        variant="ivory"
        id="enquiry"
        labelledBy="contact-form-heading"
        dataSection="z1.contact.form"
      >
        <SectionHeader id="contact-form-heading" heading={t(contactPage.form.heading)} />
        <FormSplit
          form={
            <EnquiryForm
              eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
              source={contactPage.form.source}
            />
          }
          aside={
            <NextStepper
              section="z1.contact.form.next"
              id="next-heading"
              heading={t(contactPage.next.heading)}
              steps={contactPage.next.steps.map((step) => t(step))}
            />
          }
        />
      </Section>

      <Section variant="sandal" labelledBy="map-heading" dataSection="z1.contact.map">
        <SectionHeader id="map-heading" heading={t(contactPage.map.heading)} />
        <MapCard
          src={contact.mapEmbedUrl}
          title={t(contactPage.map.title)}
          buttonLabel={t(contactPage.map.button)}
          note={t(contactPage.map.note)}
        />
      </Section>
    </>
  );
}
