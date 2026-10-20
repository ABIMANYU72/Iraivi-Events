import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { Heading } from "@/components/ui/Heading";
import { PrefillButton } from "@/components/ui/PrefillButton";
import { Section } from "@/components/ui/Section";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
import { GuestJourney } from "@/components/weddings/GuestJourney";
import { ModeCards } from "@/components/weddings/ModeCards";
import { StageSection } from "@/components/weddings/StageSection";
import { WeddingProcess } from "@/components/weddings/WeddingProcess";
import { WeddingsCta } from "@/components/weddings/WeddingsCta";
import { WEDDINGS_BASE } from "@/config/weddings";
import { media } from "@/content/media";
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
      <PageHero
        section="z3.services.hero"
        id="services-title"
        title={t(services.title)}
        intro={t(services.intro)}
        decor="garland"
      />

      <ModeCards
        section="z3.services.modes"
        id="modes-heading"
        heading={t(services.modes.heading)}
        variant="sandal"
        items={services.modes.items.map((item) => ({
          title: t(item.title),
          text: t(item.text),
          goodFor: t(item.goodFor),
        }))}
      />

      {weddingStages.map((stage, index) => (
        <StageSection
          key={stage.id}
          id={stage.id}
          title={t(stage.title)}
          description={t(stage.description)}
          arrangeHeading={t(services.arrangeHeading)}
          chips={weddingServices.map((item) => t(item.title))}
          action={
            <PrefillButton
              label={t(services.planButton)}
              prefill={{ eventType: t(stage.eventType) }}
              className={styles.plan}
            />
          }
          media={stageMedia[stage.id]}
          flip={index % 2 === 1}
          variant={index % 2 === 0 ? "ivory" : "sandal"}
        />
      ))}

      <Section
        variant="sandal"
        labelledBy="customs-heading"
        dataSection="z3.services.customs"
        narrow
      >
        <Reveal direction="up" distance={12} className={styles.note}>
          <SprigDivider />
          <Heading level={2} id="customs-heading" align="center">
            {t(services.note.heading)}
          </Heading>
          <p className={styles.quote}>{t(services.note.text)}</p>
          <SprigDivider />
        </Reveal>
      </Section>

      <GuestJourney
        section="z3.services.guests"
        id="guests-heading"
        heading={t(services.guests.heading)}
        text={t(services.guests.text)}
        chips={services.guests.chips.map((chip) => t(chip))}
      />

      <WeddingProcess
        section="z3.services.process"
        heading={t(weddingProcess.heading)}
        variant="ivory"
        steps={weddingProcess.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
      />

      <WeddingsCta
        section="z3.services.cta"
        heading={t(services.cta.heading)}
        text={t(services.cta.text)}
        source={services.cta.source}
      />
    </>
  );
}
