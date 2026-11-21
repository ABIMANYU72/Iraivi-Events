import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { GalleryServiceSection } from "@/components/gallery/GalleryServiceSection";
import { GalleryTabs } from "@/components/milestone/GalleryTabs";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { MILESTONE_BASE } from "@/config/milestone";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryPage } from "@/content/milestone/galleryPage";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { getVisibleGalleryServices, type ResolvedGalleryService } from "@/lib/media/gallery";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./gallery.module.css";

const path = `${MILESTONE_BASE}/gallery`;

// The canonical stays on the plain path whatever ?level= is set to.
export function generateMetadata(): Metadata {
  if (!isGalleryEnabled()) return {};
  return buildMetadata({
    title: galleryPage.seo.title,
    description: galleryPage.seo.description,
    path,
  });
}

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const LEVELS = [
  { id: "basic", label: "Basic", photoLevel: "Basic" },
  { id: "premium", label: "Premium", photoLevel: "Premium" },
] as const;

/** The services' photos of one level only; a service with none of that level is left out. */
function servicesOfLevel(services: ResolvedGalleryService[], photoLevel: "Basic" | "Premium") {
  return services
    .map((service) => ({
      ...service,
      items: service.items.filter((item) => item.kind === "photo" && item.level === photoLevel),
    }))
    .filter((service) => service.items.length > 0);
}

export default async function MilestoneGalleryPage({ searchParams }: PageProps) {
  if (!isGalleryEnabled()) notFound();
  const raw = (await searchParams).level;
  const initial = (Array.isArray(raw) ? raw[0] : raw) === "premium" ? "premium" : "basic";
  const services = getVisibleGalleryServices("milestone");

  return (
    <>
      <JsonLd data={buildMilestoneBreadcrumb([{ name: galleryPage.seo.title, path }])} />
      <PageHero
        section={galleryPage.sections.hero}
        id="gallery-title"
        title="Gallery"
        intro={t(galleryPage.intro)}
        decor="kolam"
        strip={
          <div className={styles.skyline} aria-hidden="true">
            <GopuramSkyline layer={2} />
          </div>
        }
      />
      <div className={styles.tabs} id="gallery">
        <GalleryTabs
          label="Ceremony photo galleries"
          initialId={initial}
          queryParam="level"
          tabs={LEVELS.map((level) => ({
            id: level.id,
            label: level.label,
            intro: t(galleryPage.levelIntros[level.id]),
            panel: servicesOfLevel(services, level.photoLevel).map((service, index) => (
              <GalleryServiceSection
                key={service.id}
                service={service}
                anchorId={`${service.id}-${level.id}`}
                dataSection={galleryPage.sections.service}
                index={index}
                priority={level.id === initial && index === 0}
              />
            )),
          }))}
        />
      </div>
    </>
  );
}
