import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { InfoBand } from "@/components/sections/InfoBand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { StoryBlock } from "@/components/sections/StoryBlock";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { Section } from "@/components/ui/Section";
import { about } from "@/content/main/about";
import { enquiryContent } from "@/content/main/enquiry";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: about.seo.title,
  description: about.seo.description,
  path: "/aboutus",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: about.seo.title, path: "/aboutus" }])} />
      <Section variant="sandal" labelledBy="about-title" narrow>
        <SectionHeader
          id="about-title"
          level={1}
          heading={t(about.title)}
          subheading={t(about.subtitle)}
        />
      </Section>
      <StoryBlock
        id="story-heading"
        heading={t(about.story.heading)}
        paragraphs={about.story.paragraphs.map((p) => t(p))}
        variant="ivory"
      />
      <InfoBand
        section="z1.about.journey"
        id="journey-heading"
        heading={t(about.journey.heading)}
        items={about.journey.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
        numbered
        variant="sandal"
      />
      <ValuesGrid
        id="values-heading"
        heading={t(about.values.heading)}
        variant="ivory"
        items={about.values.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
      />
      <InfoBand
        section="z1.about.promise"
        id="promise-heading"
        heading={t(about.promise.heading)}
        notes={about.promise.items.map((item) => t(item))}
        variant="maroon"
        narrow
      />
      <ValuesGrid
        id="team-heading"
        heading={t(about.team.heading)}
        variant="sandal"
        items={about.team.members.map((member) => ({
          title: t(member.name),
          meta: t(member.role),
          text: member.bio ? t(member.bio) : "",
        }))}
      />
      <StoryBlock
        id="area-heading"
        heading={t(about.area.heading)}
        paragraphs={[t(about.area.text)]}
        variant="ivory"
      />
      <CtaBand
        heading={t(about.cta.heading)}
        text={t(about.cta.text)}
        source={about.cta.source}
        eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
