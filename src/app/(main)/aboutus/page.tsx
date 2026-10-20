import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { AboutHeroStrip } from "@/components/zone1/AboutHeroStrip";
import { AboutStory } from "@/components/zone1/AboutStory";
import { AreaBand } from "@/components/zone1/AreaBand";
import { JourneyTimeline } from "@/components/zone1/JourneyTimeline";
import { PromisePanel } from "@/components/zone1/PromisePanel";
import { TeamGrid } from "@/components/zone1/TeamGrid";
import { ValueCards } from "@/components/zone1/ValueCards";
import { Zone1Cta } from "@/components/zone1/Zone1Cta";
import { about } from "@/content/main/about";
import { enquiryContent } from "@/content/main/enquiry";
import { media } from "@/content/media";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: about.seo.title,
  description: about.seo.description,
  path: "/aboutus",
});

export default function AboutPage() {
  const hasTeam = about.team.members.length > 0;
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: about.seo.title, path: "/aboutus" }])} />
      <PageHero
        section="z1.about.hero"
        id="about-title"
        title={t(about.title)}
        intro={t(about.subtitle)}
        strip={<AboutHeroStrip alt={media.hero.alt} />}
      />
      <AboutStory
        section="z1.about.story"
        id="story-heading"
        heading={t(about.story.heading)}
        paragraphs={about.story.paragraphs.map((p) => t(p))}
        variant="sandal"
      />
      <JourneyTimeline
        section="z1.about.journey"
        id="journey-heading"
        heading={t(about.journey.heading)}
        steps={about.journey.steps.map((step) => ({ title: t(step.title), text: t(step.text) }))}
        variant="ivory"
      />
      <ValueCards
        section="z1.about.values"
        id="values-heading"
        heading={t(about.values.heading)}
        variant="sandal"
        items={about.values.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
      />
      <PromisePanel
        section="z1.about.promise"
        id="promise-heading"
        heading={t(about.promise.heading)}
        items={about.promise.items.map((item) => t(item))}
      />
      <TeamGrid
        section="z1.about.team"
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
        section="z1.about.area"
        id="area-heading"
        heading={t(about.area.heading)}
        text={t(about.area.text)}
        variant={hasTeam ? "sandal" : "ivory"}
      />
      <Zone1Cta
        section="z1.about.cta"
        heading={t(about.cta.heading)}
        text={t(about.cta.text)}
        source={about.cta.source}
        eventTypeOptions={enquiryContent.eventTypeOptions.map((option) => t(option))}
        edge={hasTeam ? "sandal" : "ivory"}
      />
    </>
  );
}
