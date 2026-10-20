import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { InfoBand } from "@/components/sections/InfoBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { Heading } from "@/components/ui/Heading";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { PrefillButton } from "@/components/ui/PrefillButton";
import { Section } from "@/components/ui/Section";
import { WEDDINGS_BASE } from "@/config/weddings";
import { media } from "@/content/media";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import { weddingProcess, weddingServices, weddingStages } from "@/content/weddings/home";
import { weddingsServices as services } from "@/content/weddings/services";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./services.module.css";

export const metadata: Metadata = buildMetadata({
  title: services.seo.title,
  description: services.seo.description,
  path: `${WEDDINGS_BASE}/services`,
});

const stageMedia = {
  engagement: media.weddings.stage.engagement,
  wedding: media.weddings.stage.wedding,
  reception: media.weddings.stage.reception,
} as const;

export default function WeddingsServicesPage() {
  return (
    <>
      <JsonLd
        data={buildWeddingsBreadcrumb([
          { name: services.seo.title, path: `${WEDDINGS_BASE}/services` },
        ])}
      />
      <Section variant="sandal" labelledBy="services-title" narrow>
        <SectionHeader
          divider="sprig"
          id="services-title"
          level={1}
          heading={t(services.title)}
          subheading={t(services.intro)}
        />
      </Section>

      <ValuesGrid
        divider="sprig"
        id="modes-heading"
        heading={t(services.modes.heading)}
        variant="ivory"
        items={services.modes.items.map((item) => ({
          title: t(item.title),
          text: t(item.text),
          meta: t(item.goodFor),
        }))}
      />

      {weddingStages.map((stage, index) => (
        <Section
          key={stage.id}
          id={stage.id}
          variant={index % 2 === 0 ? "sandal" : "ivory"}
          labelledBy={`${stage.id}-heading`}
        >
          <div className={styles.stage}>
            <div className={styles.media}>
              <MediaSlot
                slot={stageMedia[stage.id]}
                shape="arch"
                aspectRatio="4 / 3"
                sizes="(min-width: 48rem) 30vw, 80vw"
              />
            </div>
            <div>
              <Heading level={2} id={`${stage.id}-heading`}>
                {t(stage.title)}
              </Heading>
              <p>{t(stage.description)}</p>
              <Heading level={3} size={3}>
                {t(services.arrangeHeading)}
              </Heading>
              <ul className={styles.list}>
                {weddingServices.map((item) => (
                  <li key={t(item.title)}>{t(item.title)}</li>
                ))}
              </ul>
              <PrefillButton
                label={t(services.planButton)}
                prefill={{ eventType: t(stage.eventType) }}
              />
            </div>
          </div>
        </Section>
      ))}

      <Section variant="secondary" labelledBy="customs-heading" narrow>
        <div className={styles.note}>
          <Heading level={2} id="customs-heading">
            {t(services.note.heading)}
          </Heading>
          <p>{t(services.note.text)}</p>
        </div>
      </Section>

      <InfoBand
        section="z3.services.guests"
        id="guests-heading"
        divider="sprig"
        heading={t(services.guests.heading)}
        text={t(services.guests.text)}
        chips={services.guests.chips.map((chip) => t(chip))}
        variant="sandal"
        narrow
      />

      <ProcessSteps
        divider="sprig"
        numberStyle="circle"
        heading={t(weddingProcess.heading)}
        variant="ivory"
        steps={weddingProcess.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />

      <CtaBand
        showGuestCount
        showVenueStatus
        showServiceInterest
        copy={weddingsEnquiry.copy}
        heading={t(services.cta.heading)}
        text={t(services.cta.text)}
        source={services.cta.source}
        eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
