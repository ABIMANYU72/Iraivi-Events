import type { Metadata } from "next";
import { ArrangementOptions } from "@/components/milestone/ArrangementOptions";
import { ContactAside } from "@/components/milestone/ContactAside";
import { PrefillButton } from "@/components/milestone/PrefillButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { Section } from "@/components/ui/Section";
import { MILESTONE_BASE } from "@/config/milestone";
import { milestoneCeremonies, milestoneHome, milestoneProcess } from "@/content/milestone/home";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import { milestoneServices as services } from "@/content/milestone/services";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./services.module.css";

export const metadata: Metadata = buildMetadata({
  title: services.seo.title,
  description: services.seo.description,
  path: `${MILESTONE_BASE}/services`,
});

export default function MilestoneServicesPage() {
  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: services.seo.title, path: `${MILESTONE_BASE}/services` },
        ])}
      />
      <Section variant="sandal" labelledBy="services-title" narrow>
        <SectionHeader
          id="services-title"
          level={1}
          ornament
          heading={t(services.title)}
          subheading={t(services.intro)}
        />
      </Section>

      {milestoneCeremonies.map((ceremony, index) => (
        <Section
          key={ceremony.id}
          id={ceremony.id}
          variant={index % 2 === 0 ? "ivory" : "sandal"}
          labelledBy={`${ceremony.id}-heading`}
          narrow
        >
          <p className={styles.tag}>{t(ceremony.tag)}</p>
          <Heading level={2} id={`${ceremony.id}-heading`}>
            {t(ceremony.title)}
          </Heading>
          <p>{t(ceremony.text)}</p>
          <Heading level={3} size={3}>
            {t(services.coversHeading)}
          </Heading>
          <ul className={styles.list}>
            {services.covers.map((item) => (
              <li key={t(item)}>{t(item)}</li>
            ))}
          </ul>
          <PrefillButton
            label={t(services.planButton)}
            prefill={{ eventType: t(ceremony.eventType) }}
          />
        </Section>
      ))}

      <ArrangementOptions
        variant="ivory"
        id="arrangement-heading"
        heading={t(services.arrangementHeading)}
      />

      <Section variant="sandal" labelledBy="gallery-block-heading">
        <SectionHeader
          id="gallery-block-heading"
          ornament
          heading={t(services.gallery.heading)}
          subheading={t(services.gallery.text)}
        />
        <ul className={styles.cards}>
          {services.gallery.cards.map((card) => (
            <li key={card.id} className={styles.card}>
              <Heading level={3} size={3}>
                {t(card.title)}
              </Heading>
              <p>{t(card.text)}</p>
              <Button href={zoneHref("milestone", card.path)} variant="secondary">
                {t(card.linkLabel)}
              </Button>
            </li>
          ))}
        </ul>
      </Section>

      <ProcessSteps
        ornament
        heading={t(milestoneProcess.heading)}
        subheading={t(milestoneProcess.subheading)}
        variant="ivory"
        steps={milestoneProcess.steps.map((step) => ({
          title: t(step.title),
          text: t(step.text),
          image: (
            <ManifestPicture
              name={step.image.file}
              alt={t(step.image.alt)}
              sizes="(min-width: 48rem) 30vw, 100vw"
            />
          ),
        }))}
      />
      <CtaBand
        ornament
        showGuestCount
        copy={milestoneEnquiry.copy}
        heading={t(services.cta.heading)}
        text={t(services.cta.text)}
        source={services.cta.source}
        eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((option) => t(option))}
        aside={
          <ContactAside
            image={{
              file: milestoneHome.contact.image.file,
              alt: t(milestoneHome.contact.image.alt),
            }}
          />
        }
      />
    </>
  );
}
