import { MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { FormSplit } from "@/components/sections/FormSplit";
import { MapEmbed } from "@/components/sections/MapEmbed";
import { NextSteps } from "@/components/sections/NextSteps";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
import { milestoneContactPage as page } from "@/content/milestone/contact";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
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

export default function MilestoneContactPage() {
  const cards = page.cards;

  return (
    <>
      <JsonLd
        data={[
          buildMilestoneLocalBusinessJsonLd(),
          buildMilestoneBreadcrumb([{ name: page.seo.title, path: `${MILESTONE_BASE}/contactus` }]),
        ]}
      />
      <Section variant="sandal" labelledBy="contact-title">
        <SectionHeader
          id="contact-title"
          level={1}
          ornament
          heading={t(page.title)}
          subheading={t(page.intro)}
        />
        <ContactDetails
          cards={[
            {
              id: "call",
              label: t(cards.call),
              hint: t(page.hints.call),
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
              hint: t(page.hints.whatsapp),
              icon: <MessageCircle aria-hidden="true" size={24} />,
              content: (
                <Button href={whatsappHref(milestone.whatsappMessage)} variant="whatsapp">
                  {t(cards.whatsappButton)}
                </Button>
              ),
            },
          ]}
        />
      </Section>

      <Section variant="ivory" labelledBy="contact-form-heading" dataSection="z2.contact.form">
        <SectionHeader id="contact-form-heading" ornament heading={t(page.form.heading)} />
        <FormSplit
          helper={t(page.form.helper)}
          form={
            <EnquiryForm
              eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((option) => t(option))}
              source={page.form.source}
              showGuestCount
              copy={milestoneEnquiry.copy}
            />
          }
          aside={
            <NextSteps
              section="z2.contact.next"
              id="next-heading"
              heading={t(page.next.heading)}
              steps={page.next.steps.map((step) => t(step))}
              numbered
            />
          }
        />
      </Section>

      <Section variant="sandal">
        <ContactDetails
          cards={[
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
      </Section>

      <Section variant="ivory" labelledBy="map-heading">
        <SectionHeader id="map-heading" ornament heading={t(page.map.heading)} />
        <MapEmbed
          src={contact.mapEmbedUrl}
          title={t(page.map.title)}
          buttonLabel={t(page.map.button)}
          note={t(page.map.note)}
        />
      </Section>
    </>
  );
}
