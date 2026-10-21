import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/PageHero";
import { CaseStudyFilter, type FilterOption } from "@/components/sections/CaseStudyFilter";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { WorksEmpty } from "@/components/zone1/WorksEmpty";
import { telHref, whatsappHref } from "@/config/contact";
import { galleryCopy, mediaCopy } from "@/content/gallery-copy";
import {
  albumCounts,
  countLabel,
  eventTypeOptions,
  filterAlbums,
  type GalleryQuery,
  type ResolvedAlbum,
} from "@/lib/media/albums";
import { albumHref, formatMonth, galleryHref } from "@/lib/media/links";
import { t, type LocalizedString } from "@/lib/utils";
import { AlbumCard, type AlbumCardData } from "./AlbumCard";
import { zoneLooks, type GalleryZone } from "./zones";
import styles from "./GalleryIndexView.module.css";

export type GalleryIndexViewProps = {
  zone: GalleryZone;
  intro: LocalizedString;
  sections: { hero: string; filter: string; grid: string; empty: string };
  /** Every visible album that belongs on this page (Zone 1 lists both zones) */
  albums: ResolvedAlbum[];
  query: GalleryQuery;
  /** WhatsApp text of the zone, for the empty state */
  whatsappMessage?: string;
};

export function toCardData(album: ResolvedAlbum, sample: boolean): AlbumCardData {
  const counts = albumCounts(album);
  return {
    slug: album.slug,
    href: albumHref(album),
    title: t(album.title),
    eventType: t(album.eventType),
    ...(formatMonth(album.date) ? { date: formatMonth(album.date) } : {}),
    ...(album.cover ? { cover: album.cover } : {}),
    photos: counts.photos,
    videos: counts.videos,
    project: Boolean(album.workSlug),
    sample,
  };
}

/** The Gallery index of a zone: hero with filters, a masonry of album cards, or the empty state. */
export function GalleryIndexView({
  zone,
  intro,
  sections,
  albums,
  query,
  whatsappMessage,
}: GalleryIndexViewProps) {
  const look = zoneLooks[zone];
  const events = eventTypeOptions(albums);
  const shown = filterAlbums(albums, query);
  const f = galleryCopy.filters;

  // A link to this page with one filter changed and the others kept
  const link = (change: Partial<GalleryQuery>) => {
    const next = { ...query, ...change };
    return galleryHref(zone, { type: next.type, event: next.event, zone: next.zone });
  };
  const typeOptions: FilterOption[] = (
    [
      ["all", f.all],
      ["photos", f.photos],
      ["videos", f.videos],
    ] as const
  ).map(([value, label]) => ({ value, label: t(label), href: link({ type: value }) }));
  const eventOptions: FilterOption[] = [
    { value: "all", label: t(f.allEvents), href: link({ event: "all" }) },
    ...events.map((event) => ({
      value: event.slug,
      label: event.label,
      href: link({ event: event.slug }),
    })),
  ];
  const zoneOptions: FilterOption[] = [
    { value: "all", label: t(f.all), href: link({ zone: "all" }) },
    { value: "milestone", label: t(f.milestone), href: link({ zone: "milestone" }) },
    { value: "weddings", label: t(f.weddings), href: link({ zone: "weddings" }) },
  ];

  const hasAlbums = albums.length > 0;
  const filters = hasAlbums ? (
    <div className={styles.filters} data-section={sections.filter}>
      <CaseStudyFilter
        label={t(f.typeLabel)}
        options={typeOptions}
        active={query.type}
        align="start"
      />
      {events.length > 1 ? (
        <CaseStudyFilter
          label={t(f.eventLabel)}
          options={eventOptions}
          active={query.event}
          align="start"
        />
      ) : null}
      {zone === "main" ? (
        <CaseStudyFilter
          label={t(f.zoneLabel)}
          options={zoneOptions}
          active={query.zone}
          align="start"
        />
      ) : null}
    </div>
  ) : null;

  return (
    <>
      <PageHero
        section={sections.hero}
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
      >
        {filters}
      </PageHero>
      <Section variant="sandal" dataSection={sections.grid} labelledBy="gallery-heading">
        {!hasAlbums ? (
          <WorksEmpty
            section={sections.empty}
            ornament={look.fallback}
            text={t(galleryCopy.empty)}
            actions={[
              { label: t(mediaCopy.call), href: telHref, variant: "primary" },
              {
                label: t(mediaCopy.whatsapp),
                href: whatsappHref(whatsappMessage),
                variant: "whatsapp",
              },
            ]}
          />
        ) : shown.length === 0 ? (
          <div className={styles.noMatch}>
            <p>{t(galleryCopy.noMatch)}</p>
            <Button href={galleryHref(zone)} variant="secondary">
              {t(galleryCopy.resetFilters)}
            </Button>
          </div>
        ) : (
          <ul className={styles.grid} data-testid="album-grid">
            {shown.map((album, index) => {
              const counts = albumCounts(album);
              const data = toCardData(album, album.isSample);
              return (
                <Reveal as="li" key={`${album.zone}/${album.slug}`} delay={(index % 3) * 90}>
                  <AlbumCard
                    album={data}
                    look={look}
                    priority={index === 0}
                    headingLevel={2}
                    labels={{
                      photoCount: countLabel(
                        counts.photos,
                        t(galleryCopy.card.photo),
                        t(galleryCopy.card.photos),
                      ),
                      videoCount: countLabel(
                        counts.videos,
                        t(galleryCopy.card.video),
                        t(galleryCopy.card.videos),
                      ),
                      project: t(galleryCopy.card.project),
                      sample: t(mediaCopy.sample),
                    }}
                  />
                </Reveal>
              );
            })}
          </ul>
        )}
      </Section>
    </>
  );
}
