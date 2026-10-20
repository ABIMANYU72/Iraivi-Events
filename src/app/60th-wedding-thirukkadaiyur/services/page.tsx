import type { Metadata } from "next";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { TempleBell } from "@/components/graphics/TempleBell";
import { ArrangementOptions } from "@/components/milestone/ArrangementOptions";
import { CareTimeline } from "@/components/milestone/CareTimeline";
import { CeremonyBlock } from "@/components/milestone/CeremonyBlock";
import { DiyaProcess } from "@/components/milestone/DiyaProcess";
import { GalleryCards } from "@/components/milestone/GalleryCards";
import { MilestoneCta } from "@/components/milestone/MilestoneCta";
import { StayMosaic } from "@/components/milestone/StayMosaic";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { PageHero } from "@/components/sections/PageHero";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { PrefillButton } from "@/components/ui/PrefillButton";
import { MILESTONE_BASE } from "@/config/milestone";
import { milestoneFaqs } from "@/content/milestone/faqs";
import {
  basicGallery,
  gallery,
  galleryAltPrefix,
  premiumGallery,
  type GalleryEntry,
} from "@/content/milestone/gallery";
import { milestoneCeremonies, milestoneHome, milestoneProcess } from "@/content/milestone/home";
import { milestoneServices as services } from "@/content/milestone/services";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { hasManifestImage } from "@/lib/milestoneImages";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./services.module.css";

export const metadata: Metadata = buildMetadata({
  title: services.seo.title,
  description: services.seo.description,
  path: `${MILESTONE_BASE}/services`,
});

/** The gallery photo shown in the arch for each ceremony (chosen for the look, not for the caption). */
const CEREMONY_PHOTOS: Record<string, string> = {
  shashtiapthapoorthi: "gallery/premium/03.webp",
  "bheema-ratha-shanthi": "gallery/premium/08.webp",
  sadabishekam: "gallery/basic/12.webp",
};

function altFor(entry: GalleryEntry): string {
  return `${t(galleryAltPrefix[entry.level])}: ${t(entry.caption)}`;
}

export default function MilestoneServicesPage() {
  const featuredFaqs = milestoneFaqs
    .filter((faq) => faq.featured)
    .map((faq) => ({ id: faq.id, question: t(faq.question), answer: t(faq.answer) }));

  // Stay and meals: each chip is a real gallery caption, shown with its own photo
  const stayTiles = services.stay.chips.flatMap((chip) => {
    const label = t(chip);
    // A caption can appear in both levels; use the first one whose photo is available
    const entry = gallery.find((item) => t(item.caption) === label && hasManifestImage(item.file));
    return entry ? [{ file: entry.file, alt: altFor(entry), label }] : [];
  });

  const collage = (entries: GalleryEntry[]) =>
    entries
      .filter((entry) => hasManifestImage(entry.file))
      .slice(0, 3)
      .map((entry) => ({ file: entry.file, alt: altFor(entry), caption: t(entry.caption) }));

  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: services.seo.title, path: `${MILESTONE_BASE}/services` },
        ])}
      />
      <PageHero
        section="z2.services.hero"
        id="services-title"
        title={t(services.title)}
        intro={t(services.intro)}
        decor="kolam"
        chips={milestoneCeremonies.map((ceremony) => ({
          label: t(ceremony.tag),
          href: `#${ceremony.id}`,
        }))}
        strip={
          <div className={styles.skyline} aria-hidden="true">
            <div>
              <GopuramSkyline layer={2} />
            </div>
          </div>
        }
      />

      {milestoneCeremonies.map((ceremony, index) => {
        const file = CEREMONY_PHOTOS[ceremony.id];
        const entry = file ? gallery.find((item) => item.file === file) : undefined;
        return (
          <CeremonyBlock
            key={ceremony.id}
            id={ceremony.id}
            tag={t(ceremony.tag)}
            title={t(ceremony.title)}
            text={t(ceremony.text)}
            coversHeading={t(services.coversHeading)}
            covers={services.covers.map((item) => t(item))}
            customsLine={t(services.customsLine)}
            action={
              <PrefillButton
                label={t(services.planButton)}
                prefill={{ eventType: t(ceremony.eventType) }}
              />
            }
            image={
              entry && hasManifestImage(entry.file)
                ? { file: entry.file, alt: altFor(entry) }
                : undefined
            }
            imageFirst={index % 2 === 1}
            variant={index % 2 === 0 ? "ivory" : "sandal"}
          />
        );
      })}

      <CareTimeline
        section="z2.services.care"
        id="care-heading"
        heading={t(services.care.heading)}
        items={services.care.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
        variant="sandal"
      />

      <StayMosaic
        section="z2.services.stay"
        id="stay-heading"
        heading={t(services.stay.heading)}
        text={t(services.stay.text)}
        tiles={stayTiles}
        variant="ivory"
      />

      <ArrangementOptions
        section="z2.services.options"
        wide
        variant="sandal"
        id="arrangement-heading"
        heading={t(services.arrangementHeading)}
      />

      <GalleryCards
        section="z2.services.gallery-cards"
        id="gallery-block-heading"
        heading={t(services.gallery.heading)}
        text={t(services.gallery.text)}
        variant="ivory"
        cards={services.gallery.cards.map((card) => ({
          id: card.id,
          title: t(card.title),
          text: t(card.text),
          linkLabel: t(card.linkLabel),
          href: zoneHref("milestone", card.path),
          thumbs: collage(card.id === "premium" ? premiumGallery : basicGallery),
        }))}
      />

      <DiyaProcess
        section="z2.services.process"
        heading={t(milestoneProcess.heading)}
        subheading={t(milestoneProcess.subheading)}
        variant="sandal"
        steps={milestoneProcess.steps.map((step) => ({
          title: t(step.title),
          text: t(step.text),
          image: (
            <ManifestPicture
              name={step.image.file}
              alt={t(step.image.alt)}
              sizes="(min-width: 48rem) 30vw, 100vw"
            />
          ),
        }))}
      />

      <FaqTeaser
        section="z2.services.faq"
        layout="split"
        icon={<TempleBell size={52} />}
        heading={t(milestoneHome.faqTeaser.heading)}
        linkLabel={t(milestoneHome.faqTeaser.linkLabel)}
        href={zoneHref("milestone", "/faqs")}
        items={featuredFaqs}
        variant="ivory"
      />

      <MilestoneCta
        section="z2.services.cta"
        heading={t(services.cta.heading)}
        text={t(services.cta.text)}
        source={services.cta.source}
      />
    </>
  );
}
