import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { InfoBand } from "@/components/sections/InfoBand";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { StoryBlock } from "@/components/sections/StoryBlock";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { Section } from "@/components/ui/Section";
import { getCrossZone } from "@/config/crossZone";
import { WEDDINGS_BASE } from "@/config/weddings";
import { weddingsAbout as about } from "@/content/weddings/about";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: about.seo.title,
  description: about.seo.description,
  path: `${WEDDINGS_BASE}/aboutus`,
});

export default function WeddingsAboutPage() {
  const otherServices = getCrossZone("weddings").aboutBlock;
  return (
    <>
      <JsonLd
        data={buildWeddingsBreadcrumb([
          { name: about.seo.title, path: `${WEDDINGS_BASE}/aboutus` },
        ])}
      />
      <Section variant="sandal" labelledBy="about-title" narrow>
        <SectionHeader divider="sprig" id="about-title" level={1} heading={t(about.title)} />
      </Section>
      <StoryBlock
        id="story-heading"
        heading={t(about.story.heading)}
        paragraphs={about.story.paragraphs.map((p) => t(p))}
        variant="ivory"
      />
      <ValuesGrid
        divider="sprig"
        id="values-heading"
        heading={t(about.values.heading)}
        variant="sandal"
        items={about.values.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
      />
      <InfoBand
        section="z3.about.family"
        id="family-heading"
        divider="sprig"
        heading={t(about.family.heading)}
        text={t(about.family.text)}
        variant="ivory"
        narrow
      />
      <ValuesGrid
        divider="sprig"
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
      {otherServices ? (
        <OtherServicesBlock
          variant="secondary"
          heading={t(otherServices.heading)}
          text={otherServices.text ? t(otherServices.text) : undefined}
          buttonLabel={t(otherServices.buttonLabel)}
          href={otherServices.href}
        />
      ) : null}
      <CtaBand
        showGuestCount
        showVenueStatus
        showServiceInterest
        copy={weddingsEnquiry.copy}
        heading={t(about.cta.heading)}
        text={t(about.cta.text)}
        source={about.cta.source}
        eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((option) => t(option))}
      />
    </>
  );
}
