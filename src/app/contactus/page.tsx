import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { originSite, type OriginSearchParams } from "@/app/originSite";
import { ContactLayout } from "@/components/contact/ContactLayout";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { BigPhone } from "@/components/zone1/BigPhone";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { contactPage } from "@/content/main/contact";
import { enquiryContent } from "@/content/main/enquiry";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld/localBusiness";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { contactQueryOptions } from "./queryOptions";
import styles from "./contact.module.css";

export const metadata: Metadata = buildMetadata({
  title: contactPage.seo.title,
  description: contactPage.seo.description,
  path: "/contactus",
});

/** Tells an enquiry's reader which site it came from. */
const SOURCES = {
  main: contactPage.form.source,
  milestone: "milestone-contact",
  weddings: "weddings-contact",
};

type ContactPageProps = { searchParams: OriginSearchParams };

/** The one Contact page of all three sites. Its content is the same whichever site it came from. */
export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { zone, Layout } = await originSite(searchParams);

  return (
    <Layout>
      {/* Keeps the page's own colours inside another site's navbar and footer */}
      <div data-zone="main">
        <ContactContent source={SOURCES[zone]} />
      </div>
    </Layout>
  );
}

function ContactContent({ source }: { source: string }) {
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

      <ContactLayout
        zone="main"
        frame="plain"
        sections={{
          form: "z1.contact.form",
          cards: "z1.contact.quick",
          next: "z1.contact.form.next",
          map: "z1.contact.map",
        }}
        cardsLabel={t(contactPage.title)}
        followLabel={t(contactPage.cards.follow)}
        form={{
          heading: t(contactPage.form.heading),

          node: (
            <EnquiryForm
              bare
              eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
              source={source}
              queryOptions={contactQueryOptions}
            />
          ),
        }}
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
            content: <WhatsAppButton href={whatsappHref()} label={t(cards.whatsappButton)} />,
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
              <address className={styles.address}>{contact.addressLines.join(", ")}</address>
            ),
          },
          {
            id: "hours",
            label: t(cards.hours),
            icon: <Clock aria-hidden="true" size={24} />,
            content: <p>{contact.hours}</p>,
          },
        ]}
        next={{
          heading: t(contactPage.next.heading),
          steps: contactPage.next.steps.map((step) => t(step)),
        }}
        map={{
          heading: t(contactPage.map.heading),
          title: t(contactPage.map.title),
          button: t(contactPage.map.button),
          note: t(contactPage.map.note),
          directions: t(contactPage.map.directions),
          open: t(contactPage.map.open),
        }}
      />
    </>
  );
}
