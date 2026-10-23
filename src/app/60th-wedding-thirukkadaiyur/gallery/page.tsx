import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ZoneGalleryPage } from "@/components/gallery/GalleryPages";
import { JsonLd } from "@/components/seo/JsonLd";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryPage } from "@/content/milestone/galleryPage";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { galleryHasItems, getVisibleGalleryServices } from "@/lib/media/gallery";
import { buildMetadata, isIndexable } from "@/lib/seo";

const path = `${MILESTONE_BASE}/gallery`;

// An empty gallery is noindex.
export function generateMetadata(): Metadata {
  if (!isGalleryEnabled()) return {};
  return buildMetadata({
    title: galleryPage.seo.title,
    description: galleryPage.seo.description,
    path,
    indexable: isIndexable() && galleryHasItems("milestone"),
  });
}

export default function MilestoneGalleryPage() {
  if (!isGalleryEnabled()) notFound();
  return (
    <>
      <JsonLd data={buildMilestoneBreadcrumb([{ name: galleryPage.seo.title, path }])} />
      <ZoneGalleryPage
        zone="milestone"
        intro={galleryPage.intro}
        sections={galleryPage.sections}
        services={getVisibleGalleryServices("milestone")}
        whatsappMessage={milestone.whatsappMessage}
      />
    </>
  );
}
