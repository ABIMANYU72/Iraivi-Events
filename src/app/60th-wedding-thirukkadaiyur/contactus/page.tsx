import { MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { JsonLd } from "@/components/seo/JsonLd";
import { FormSplit } from "@/components/sections/FormSplit";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { BigPhone } from "@/components/zone1/BigPhone";
import { ContactQuick } from "@/components/zone1/ContactQuick";
import { MapCard } from "@/components/zone1/MapCard";
import { NextStepper } from "@/components/zone1/NextStepper";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
import { milestoneContactPage as page } from "@/content/milestone/contact";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import { milestoneCeremonies } from "@/content/milestone/home";
import {
  guestOptions,
  kaalamOptions,
  packageCopy,
  serviceLevels,
} from "@/content/milestone/packages";
import type { EnquiryQueryOptions } from "@/lib/enquiryQuery";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMilestoneLocalBusinessJsonLd } from "@/lib/jsonld/milestoneBusiness";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./contact.module.css";

export const metadata: Metadata = buildMetadata({
  title: page.seo.title,
  description: page.seo.description,
  path: `${MILESTONE_BASE}/contactus`,
});

/** What the address query may prefill: the ceremony links and the arrangement selector's choices. */
function buildQueryOptions(): EnquiryQueryOptions {
  const eventTypes = milestoneEnquiry.eventTypeOptions;
  const fallback = eventTypes[eventTypes.length - 1];
  return {
    eventTypes: Object.fromEntries(milestoneCeremonies.map((c) => [c.queryId, t(c.eventType)])),
    guests: Object.fromEntries(
      guestOptions.map((o) => [o.id, { guestCount: o.guestCount, label: t(o.label) }]),
    ),
    kaalam: Object.fromEntries(kaalamOptions.map((o) => [o.id, t(o.label)])),
    services: Object.fromEntries(serviceLevels.map((o) => [o.id, t(o.label)])),
    message: { prefix: t(packageCopy.messagePrefix), summaryTemplate: packageCopy.summaryTemplate },
    fallbackEventType: fallback ? t(fallback) : undefined,
  };
}

export default function MilestoneContactPage() {
  const queryOptions = buildQueryOptions();
  const cards = page.cards;

  return (
    <>
      <JsonLd
        data={[
          buildMilestoneLocalBusinessJsonLd(),
          buildMilestoneBreadcrumb([{ name: page.seo.title, path: `${MILESTONE_BASE}/contactus` }]),
        ]}
      />
      <PageHero
        section="z2.contact.hero"
        id="contact-title"
        title={t(page.title)}
        intro={t(page.intro)}
        decor="kolam"
      >
        <div className={styles.heroPhone}>
          <DiyaGlow size={56} />
          <BigPhone display={contact.phoneDisplay} href={telHref} />
        </div>
      </PageHero>

      <ContactQuick
        section="z2.contact.cards"
        label={t(page.title)}
        cards={[
          {
            id: "call",
            label: t(cards.call),
            hint: t(page.hints.call),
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
            hint: t(page.hints.whatsapp),
            icon: <MessageCircle aria-hidden="true" size={28} />,
            emphasis: true,
            content: (
              <Button href={whatsappHref(milestone.whatsappMessage)} variant="whatsapp">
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
        dataSection="z2.contact.form"
      >
        <SectionHeader id="contact-form-heading" ornament heading={t(page.form.heading)} />
        <FormSplit
          helper={t(page.form.helper)}
          form={
            <EnquiryForm
              eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((option) => t(option))}
              source={page.form.source}
              showGuestCount
              queryOptions={queryOptions}
              copy={milestoneEnquiry.copy}
            />
          }
          aside={
            <NextStepper
              section="z2.contact.next"
              id="next-heading"
              heading={t(page.next.heading)}
              steps={page.next.steps.map((step) => t(step))}
              numbered
            />
          }
        />
      </Section>

      <Section variant="sandal" labelledBy="map-heading" dataSection="z2.contact.map">
        <SectionHeader id="map-heading" ornament heading={t(page.map.heading)} />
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
