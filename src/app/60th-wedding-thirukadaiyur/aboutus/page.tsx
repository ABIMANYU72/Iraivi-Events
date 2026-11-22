import type { Metadata } from "next";
import { AboutPortrait } from "@/components/milestone/AboutPortrait";
import { AboutClosing, AboutStory } from "@/components/milestone/AboutStory";
import { CeremonyMedallions } from "@/components/milestone/CeremonyMedallions";
import { StatsBand } from "@/components/milestone/StatsBand";
import { ValueRow } from "@/components/milestone/ValueRow";
import { JsonLd } from "@/components/seo/JsonLd";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { PageHero } from "@/components/sections/PageHero";
import { WhyUs } from "@/components/sections/WhyUs";
import { getCrossZone } from "@/config/crossZone";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
import { milestoneAboutPage as about } from "@/content/milestone/about";
import { milestoneAbout, milestoneCeremonies, milestoneWhyUs } from "@/content/milestone/home";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { telHref } from "@/config/contact";
import { enquiryHref } from "@/config/navigation";
import { zoneHref } from "@/lib/zoneHref";

export const metadata: Metadata = buildMetadata({
  title: about.seo.title,
  description: about.seo.description,
  path: `${MILESTONE_BASE}/aboutus`,
});

export default function MilestoneAboutPage() {
  const otherServices = getCrossZone("milestone").aboutBlock;
  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: about.seo.title, path: `${MILESTONE_BASE}/aboutus` },
        ])}
      />
      <PageHero
        section="z2.about.hero"
        id="about-title"
        title={t(about.title)}
        intro={t(milestoneAbout.tagline)}
        decor="kolam"
        align="start"
        asideBleed
        aside={
          <AboutPortrait
            image={{
              file: about.portrait.file,
              width: about.portrait.width,
              height: about.portrait.height,
              alt: t(about.portrait.alt),
            }}
          />
        }
      />

      <AboutStory
        section="z2.about.story"
        eyebrow={t(about.story.eyebrow)}
        heading={t(about.story.heading)}
        lead={t(about.story.lead)}
        chapters={about.story.chapters.map((chapter) => ({
          title: t(chapter.title),
          text: chapter.text.map((paragraph) => t(paragraph)),
        }))}
        promiseHeading={t(about.promise.heading)}
        promise={about.promise.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
      />

      <CeremonyMedallions
        section="z2.about.ceremonies"
        id="ceremonies-heading"
        heading={t(about.ceremonies.heading)}
        text={t(about.ceremonies.text)}
        variant="ivory"
        items={milestoneCeremonies.map((ceremony) => ({
          id: ceremony.id,
          numeral: /^\d+/.exec(t(ceremony.tag))?.[0] ?? "",
          title: t(ceremony.title),
          tag: t(ceremony.tag),
          href: zoneHref("milestone", `/services#${ceremony.id}`),
        }))}
      />

      <ValueRow
        section="z2.about.values"
        id="values-heading"
        heading={t(about.values.heading)}
        variant="sandal"
        items={about.values.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
      />

      <WhyUs
        section="z2.about.why"
        layout="medallion"
        ornament
        heading={t(milestoneWhyUs.heading)}
        subheading={t(milestoneWhyUs.subheading)}
        variant="ivory"
        items={milestoneWhyUs.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />

      <StatsBand
        section="z2.about.stats"
        stats={milestone.stats.map((stat) => ({ ...stat }))}
        enabled={milestone.SHOW_TRUST_STATS}
      />

      <AboutClosing
        section="z2.about.cta"
        heading={t(about.closing.heading)}
        text={t(about.closing.text)}
        call={{ label: t(about.closing.call), href: telHref }}
        enquire={{ label: t(about.closing.enquire), href: enquiryHref("milestone") }}
      />

      {otherServices ? (
        <OtherServicesBlock
          section="z2.about.backlink"
          soft
          variant="sandal"
          heading={t(otherServices.heading)}
          text={otherServices.text ? t(otherServices.text) : undefined}
          buttonLabel={t(otherServices.buttonLabel)}
          href={otherServices.href}
        />
      ) : null}
    </>
  );
}
