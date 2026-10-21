import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { CaseStudyFilter, type FilterOption } from "@/components/sections/CaseStudyFilter";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { WorksEmpty } from "@/components/zone1/WorksEmpty";
import { telHref, whatsappHref } from "@/config/contact";
import { mediaCopy, testimonialPageCopy } from "@/content/gallery-copy";
import { eventTypeOptions, getVisibleWork } from "@/lib/media/albums";
import { projectHref, testimonialsHref, withQuery } from "@/lib/media/links";
import { filterTestimonials, type ResolvedTestimonial } from "@/lib/media/testimonials";
import type { MediaZone } from "@/lib/media/schemas";
import { t, type LocalizedString } from "@/lib/utils";
import { ShowMoreList } from "./ShowMoreList";
import { TestimonialCard } from "./TestimonialCard";
import { zoneLooks, type GalleryZone } from "./zones";
import styles from "./TestimonialsView.module.css";

export type TestimonialsViewProps = {
  zone: GalleryZone;
  intro: LocalizedString;
  sections: { hero: string; filter: string; list: string; empty: string };
  /** Every visible testimonial that belongs on this page (Zone 1 lists both zones) */
  items: ResolvedTestimonial[];
  query: { event: string; zone: MediaZone | "all" };
  whatsappMessage?: string;
};

/** The Testimonials page of a zone: hero with filters, one large split card each, or the empty state. */
export function TestimonialsView({
  zone,
  intro,
  sections,
  items,
  query,
  whatsappMessage,
}: TestimonialsViewProps) {
  const look = zoneLooks[zone];
  const copy = testimonialPageCopy;
  const events = eventTypeOptions(items);
  const shown = filterTestimonials(items, query);

  const link = (change: Partial<typeof query>) => {
    const next = { ...query, ...change };
    return withQuery(testimonialsHref(zone), { event: next.event, zone: next.zone });
  };
  const eventOptions: FilterOption[] = [
    { value: "all", label: t(copy.all), href: link({ event: "all" }) },
    ...events.map((event) => ({
      value: event.slug,
      label: event.label,
      href: link({ event: event.slug }),
    })),
  ];
  const zoneOptions: FilterOption[] = [
    { value: "all", label: t(copy.all), href: link({ zone: "all" }) },
    { value: "milestone", label: t(copy.milestone), href: link({ zone: "milestone" }) },
    { value: "weddings", label: t(copy.weddings), href: link({ zone: "weddings" }) },
  ];
  const hasItems = items.length > 0;
  const filters = hasItems ? (
    <div className={styles.filters} data-section={sections.filter}>
      {events.length > 1 ? (
        <CaseStudyFilter
          label={t(copy.filterLabel)}
          options={eventOptions}
          active={query.event}
          align="start"
        />
      ) : null}
      {zone === "main" ? (
        <CaseStudyFilter
          label={t(copy.zoneLabel)}
          options={zoneOptions}
          active={query.zone}
          align="start"
        />
      ) : null}
    </div>
  ) : null;

  const labels = {
    readMore: t(copy.readMore),
    readLess: t(copy.readLess),
    viewExperience: t(copy.viewExperience),
    sample: t(mediaCopy.sample),
    photoAlt: t(copy.photoAlt),
    player: { play: t(mediaCopy.player.play), watchOnYoutube: t(mediaCopy.player.watchOnYoutube) },
  };

  return (
    <>
      <PageHero
        section={sections.hero}
        id="testimonials-heading"
        title={t(copy.title)}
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
      <Section variant="sandal" dataSection={sections.list} labelledBy="testimonials-heading">
        {!hasItems ? (
          <WorksEmpty
            section={sections.empty}
            ornament={look.fallback}
            text={t(copy.empty)}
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
            <p>{t(copy.noMatch)}</p>
            <Button href={testimonialsHref(zone)} variant="secondary">
              {t(copy.all)}
            </Button>
          </div>
        ) : (
          <ShowMoreList
            key={`${query.event}-${query.zone}`}
            label={t(copy.listLabel)}
            showMore={t(copy.showMore)}
            ids={shown.map((item) => item.id)}
          >
            {shown.map((item, index) => {
              const work = getVisibleWork(item.zone, item.workSlug);
              return (
                <TestimonialCard
                  key={item.id}
                  item={item}
                  look={look}
                  labels={labels}
                  index={index}
                  priority={index === 0}
                  projectHref={work ? projectHref(item.zone, work.slug) : undefined}
                />
              );
            })}
          </ShowMoreList>
        )}
      </Section>
    </>
  );
}
