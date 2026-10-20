import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { AboutArchHero } from "@/components/weddings/AboutArchHero";
import { FamilyBand } from "@/components/weddings/FamilyBand";
import { StoryPull } from "@/components/weddings/StoryPull";
import { ValuePills } from "@/components/weddings/ValuePills";
import { WeddingsCta } from "@/components/weddings/WeddingsCta";
import { AreaBand } from "@/components/zone1/AreaBand";
import { TeamGrid } from "@/components/zone1/TeamGrid";
import { getCrossZone } from "@/config/crossZone";
import { WEDDINGS_BASE } from "@/config/weddings";
import { media } from "@/content/media";
import { weddingsAbout as about } from "@/content/weddings/about";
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
      <AboutArchHero
        section="z3.about.hero"
        id="about-title"
        title={t(about.title)}
        alt={media.weddings.about.alt}
      />
      <StoryPull
        section="z3.about.story"
        id="story-heading"
        heading={t(about.story.heading)}
        paragraphs={about.story.paragraphs.map((p) => t(p))}
        variant="ivory"
      />
      <ValuePills
        section="z3.about.values"
        id="values-heading"
        heading={t(about.values.heading)}
        variant="sandal"
        items={about.values.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
      />
      <FamilyBand
        section="z3.about.family"
        id="family-heading"
        heading={t(about.family.heading)}
        text={t(about.family.text)}
      />
      <TeamGrid
        section="z3.about.team"
        id="team-heading"
        heading={t(about.team.heading)}
        variant="ivory"
        members={about.team.members.map((member) => ({
          name: t(member.name),
          role: t(member.role),
          bio: member.bio ? t(member.bio) : undefined,
        }))}
      />
      <AreaBand
        section="z3.about.area"
        id="area-heading"
        heading={t(about.area.heading)}
        text={t(about.area.text)}
        variant="ivory"
      />
      {otherServices ? (
        <OtherServicesBlock
          section="z3.about.other"
          banner
          variant="sandal"
          heading={t(otherServices.heading)}
          text={otherServices.text ? t(otherServices.text) : undefined}
          buttonLabel={t(otherServices.buttonLabel)}
          href={otherServices.href}
        />
      ) : null}
      <WeddingsCta
        section="z3.about.cta"
        heading={t(about.cta.heading)}
        text={t(about.cta.text)}
        source={about.cta.source}
      />
    </>
  );
}
