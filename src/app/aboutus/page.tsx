import type { Metadata } from "next";
import { originSite, type OriginSearchParams } from "@/app/originSite";
import { AboutCta } from "@/components/about/AboutCta";
import { AboutHero, FATHER_NAME, FATHER_ROLE } from "@/components/about/AboutHero";
import { OurStory } from "@/components/about/OurStory";
import { PromiseCards } from "@/components/about/PromiseCards";
import { ServiceCards } from "@/components/about/ServiceCards";
import { StepRow } from "@/components/about/StepRow";
import { WhereWeWork } from "@/components/about/WhereWeWork";
import { StatsBand } from "@/components/milestone/StatsBand";
import { ValueRow } from "@/components/milestone/ValueRow";
import { JsonLd } from "@/components/seo/JsonLd";
import { contact, telHref } from "@/config/contact";
import { milestone } from "@/config/milestone";
import { enquiryHref } from "@/config/navigation";
import { about } from "@/content/main/about";
import { contactPage } from "@/content/main/contact";
import { ourStory } from "@/content/main/ourStory";
import { buildAboutPageJsonLd } from "@/lib/jsonld/aboutPage";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t, type LocalizedString } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: about.seo.title,
  description: about.seo.description,
  path: "/aboutus",
});

type AboutPageProps = { searchParams: OriginSearchParams };

/** The one About page of all three sites. Its content is the same whichever site it came from. */
export default async function AboutPage({ searchParams }: AboutPageProps) {
  const { Layout } = await originSite(searchParams);

  return (
    <Layout>
      {/* Keeps the page's own colours inside another site's navbar and footer */}
      <div data-zone="main">
        <AboutContent />
      </div>
    </Layout>
  );
}

const pairs = (items: ReadonlyArray<{ title: LocalizedString; text: LocalizedString }>) =>
  items.map((item) => ({ title: t(item.title), text: t(item.text) }));

const link = (item: { label: LocalizedString; href: string }) => ({
  label: t(item.label),
  href: item.href,
});

function AboutContent() {
  const { hero, services, process, values, promise, area, cta } = about;
  return (
    <>
      <JsonLd
        data={[
          buildAboutPageJsonLd({
            name: about.seo.title,
            description: about.seo.description,
            founder: { name: FATHER_NAME, role: FATHER_ROLE },
          }),
          buildBreadcrumbJsonLd([{ name: about.seo.breadcrumb, path: "/aboutus" }]),
        ]}
      />
      <AboutHero
        section="z1.about.hero"
        eyebrow={t(hero.eyebrow)}
        title={t(hero.title)}
        subline={t(hero.subline)}
        call={{ label: `${t(hero.call)} ${contact.phoneDisplay}`, href: telHref }}
        readStory={{ label: t(hero.readStory), href: "#our-story" }}
        chips={hero.chips.map((chip) => t(chip))}
        chipsLabel={t(hero.chipsLabel)}
        portrait={hero.portrait}
      />
      <StatsBand
        section="z1.about.stats"
        stats={about.stats.map((stat) => ({ ...stat }))}
        enabled={milestone.SHOW_TRUST_STATS}
      />
      <OurStory
        section="z1.about.story"
        anchor="our-story"
        eyebrow={t(ourStory.eyebrow)}
        heading={t(ourStory.heading)}
        intro={t(ourStory.intro)}
        chapters={ourStory.chapters.map((chapter) => ({
          title: t(chapter.title),
          text: chapter.text.map((paragraph) => t(paragraph)),
        }))}
      />
      <ServiceCards
        section="z1.about.services"
        id="services-heading"
        heading={t(services.heading)}
        cards={services.cards.map((card) => ({
          title: t(card.title),
          text: t(card.text),
          links: card.links.map(link),
          primary: link(card.primary),
        }))}
      />
      <StepRow
        section="z1.about.process"
        id="process-heading"
        heading={t(process.heading)}
        steps={pairs(process.steps)}
      />
      <ValueRow
        section="z1.about.values"
        id="values-heading"
        heading={t(values.heading)}
        intro={t(values.intro)}
        items={pairs(values.items)}
        variant="ivory"
      />
      <PromiseCards
        section="z1.about.promise"
        id="promise-heading"
        heading={t(promise.heading)}
        items={pairs(promise.items)}
      />
      <WhereWeWork
        section="z1.about.area"
        id="area-heading"
        heading={t(area.heading)}
        intro={t(area.text)}
        remote={area.remote.map((paragraph) => t(paragraph))}
        labels={{
          visit: t(contactPage.cards.visit),
          address: t(area.card.address),
          hours: t(area.card.hours),
          call: t(area.card.phone),
          whatsapp: t(area.card.whatsapp),
        }}
        map={{
          title: t(contactPage.map.title),
          button: t(contactPage.map.button),
          note: t(contactPage.map.note),
          directions: t(contactPage.map.directions),
          open: t(contactPage.map.open),
        }}
      />
      <AboutCta
        section="z1.about.cta"
        heading={t(cta.heading)}
        paths={[
          {
            title: t(cta.milestone.title),
            text: t(cta.milestone.text),
            actions: [
              { label: `${t(cta.milestone.call)} ${contact.phoneDisplay}`, href: telHref },
              { label: t(cta.milestone.enquire), href: enquiryHref("milestone") },
            ],
          },
          {
            title: t(cta.weddings.title),
            text: t(cta.weddings.text),
            actions: [
              { label: `${t(cta.weddings.call)} ${contact.phoneDisplay}`, href: telHref },
              { label: t(cta.weddings.enquire), href: enquiryHref("weddings") },
            ],
          },
        ]}
      />
    </>
  );
}
