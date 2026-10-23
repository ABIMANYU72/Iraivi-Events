import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { PageHero } from "@/components/sections/PageHero";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { WorksEmpty } from "@/components/zone1/WorksEmpty";
import { telHref, whatsappHref } from "@/config/contact";
import { galleryCopy, mediaCopy } from "@/content/gallery-copy";
import type { ResolvedGalleryService } from "@/lib/media/gallery";
import { galleryHref, GROUP_IDS, serviceAnchor } from "@/lib/media/links";
import type { MediaZone } from "@/lib/media/schemas";
import { t, type LocalizedString } from "@/lib/utils";
import { GalleryNav } from "./GalleryNav";
import { GalleryServiceSection } from "./GalleryServiceSection";
import { zoneLooks, type GalleryZone } from "./zones";
import styles from "./GalleryPages.module.css";

type EmptyProps = { section: string; zone: GalleryZone; text: string; whatsappMessage?: string };

function GalleryEmpty({ section, zone, text, whatsappMessage }: EmptyProps) {
  return (
    <WorksEmpty
      section={section}
      ornament={zoneLooks[zone].fallback}
      text={text}
      actions={[
        { label: t(mediaCopy.call), href: telHref, variant: "primary" },
        {
          label: t(mediaCopy.whatsapp),
          href: whatsappHref(whatsappMessage),
          variant: "whatsapp",
        },
      ]}
    />
  );
}

type HeroProps = { zone: GalleryZone; section: string; intro: LocalizedString };

/** The page hero of every zone's Gallery: the title, the intro and the zone's own graphic. */
function GalleryHero({ zone, section, intro }: HeroProps) {
  return (
    <PageHero
      section={section}
      id="gallery-heading"
      title={t(galleryCopy.title)}
      intro={t(intro)}
      align="start"
      decor={zone === "milestone" ? "kolam" : zone === "weddings" ? "garland" : "lotus"}
      wave={zone !== "milestone"}
      strip={
        zone === "milestone" ? (
          <div className={styles.skyline} aria-hidden="true">
            <GopuramSkyline layer={2} />
          </div>
        ) : undefined
      }
    />
  );
}

export type ZoneGalleryProps = {
  zone: MediaZone;
  intro: LocalizedString;
  sections: { hero: string; nav: string; service: string; empty: string };
  services: ResolvedGalleryService[];
  /** WhatsApp text of the zone, for the empty state */
  whatsappMessage?: string;
};

/**
 * The Gallery of Zone 2 or Zone 3: the hero, a sticky service navigation, and a section per
 * visible service (title, optional summary, carousel) in the owner's order, or the empty state.
 */
export function ZoneGalleryPage({
  zone,
  intro,
  sections,
  services,
  whatsappMessage,
}: ZoneGalleryProps) {
  return (
    <>
      <GalleryHero zone={zone} section={sections.hero} intro={intro} />
      {services.length === 0 ? (
        <Section variant="sandal" labelledBy="gallery-heading">
          <GalleryEmpty
            section={sections.empty}
            zone={zone}
            text={t(galleryCopy.empty)}
            whatsappMessage={whatsappMessage}
          />
        </Section>
      ) : (
        <>
          {services.length > 1 ? (
            <GalleryNav
              label={t(galleryCopy.navLabel)}
              section={sections.nav}
              groups={[
                { items: services.map((service) => ({ id: service.id, label: t(service.title) })) },
              ]}
            />
          ) : null}
          {services.map((service, index) => (
            <GalleryServiceSection
              key={service.id}
              service={service}
              anchorId={serviceAnchor(service.id, zone, false)}
              dataSection={sections.service}
              index={index}
              priority={index === 0}
            />
          ))}
        </>
      )}
    </>
  );
}

export type MainGalleryProps = {
  intro: LocalizedString;
  sections: {
    hero: string;
    nav: string;
    groupMilestone: string;
    groupWeddings: string;
    emptyMilestone: string;
    emptyWeddings: string;
  };
  groups: Array<{ zone: MediaZone; services: ResolvedGalleryService[] }>;
  /** The data-section of a service in each zone's own Gallery (z2.gallery.service, z3...) */
  serviceSections: Record<MediaZone, string>;
  whatsappMessage?: string;
};

/**
 * Zone 1's Gallery: the two zones' galleries one after the other. Each group is wrapped in its
 * zone's theme (so Weddings has its rose gold) and renders the very same service sections as that
 * zone's own page, from the same data, with a link to that page.
 */
export function MainGalleryPage({
  intro,
  sections,
  groups,
  serviceSections,
  whatsappMessage,
}: MainGalleryProps) {
  const groupCopy = galleryCopy.groups;
  const groupSection = { milestone: sections.groupMilestone, weddings: sections.groupWeddings };
  const emptySection = { milestone: sections.emptyMilestone, weddings: sections.emptyWeddings };
  let first = true;
  return (
    <>
      <GalleryHero zone="main" section={sections.hero} intro={intro} />
      <GalleryNav
        label={t(galleryCopy.navLabel)}
        section={sections.nav}
        groupLinks={groups.map(({ zone }) => ({
          id: GROUP_IDS[zone],
          label: t(groupCopy[zone].navLabel),
        }))}
        groups={groups.map(({ zone, services }) => ({
          id: GROUP_IDS[zone],
          items: services.map((service) => ({
            id: serviceAnchor(service.id, zone, true),
            label: t(service.title),
          })),
        }))}
      />
      <div className={styles.groups}>
        {groups.map(({ zone, services }) => {
          const copy = groupCopy[zone];
          const headingId = `${GROUP_IDS[zone]}-title`;
          return (
            <div key={zone} id={GROUP_IDS[zone]} data-zone={zone} className={styles.group}>
              <Section
                variant="secondary"
                dataSection={groupSection[zone]}
                labelledBy={headingId}
                className={styles.groupHead}
              >
                <div className={styles.groupHeadInner}>
                  <Heading level={2} size={2} id={headingId}>
                    {t(copy.title)}
                  </Heading>
                  <Link href={galleryHref(zone)} className={styles.open}>
                    {t(copy.open)}
                    <ArrowRight aria-hidden="true" size={18} />
                  </Link>
                </div>
              </Section>
              {services.length === 0 ? (
                <Section variant="ivory" labelledBy={headingId}>
                  <GalleryEmpty
                    section={emptySection[zone]}
                    zone={zone}
                    text={t(copy.empty)}
                    whatsappMessage={whatsappMessage}
                  />
                </Section>
              ) : (
                services.map((service, index) => {
                  const priority = first;
                  first = false;
                  return (
                    <GalleryServiceSection
                      key={service.id}
                      service={service}
                      anchorId={serviceAnchor(service.id, zone, true)}
                      dataSection={serviceSections[zone]}
                      index={index}
                      headingLevel={3}
                      priority={priority}
                    />
                  );
                })
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
