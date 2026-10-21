import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryIndexView } from "@/components/gallery/GalleryIndexView";
import { JsonLd } from "@/components/seo/JsonLd";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryPage } from "@/content/milestone/galleryPage";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { eventTypeOptions, getVisibleAlbums, parseGalleryQuery } from "@/lib/media/albums";
import { buildMetadata, isIndexable } from "@/lib/seo";

const path = `${MILESTONE_BASE}/gallery`;

// The canonical is always the plain path, whatever filters are set. An empty gallery is noindex.
export function generateMetadata(): Metadata {
  if (!isGalleryEnabled()) return {};
  return buildMetadata({
    title: galleryPage.seo.title,
    description: galleryPage.seo.description,
    path,
    indexable: isIndexable() && getVisibleAlbums({ zone: "milestone" }).length > 0,
  });
}

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function MilestoneGalleryPage({ searchParams }: PageProps) {
  if (!isGalleryEnabled()) notFound();
  const albums = getVisibleAlbums({ zone: "milestone" });
  const query = parseGalleryQuery(
    await searchParams,
    eventTypeOptions(albums).map((event) => event.slug),
  );
  return (
    <>
      <JsonLd data={buildMilestoneBreadcrumb([{ name: galleryPage.seo.title, path }])} />
      <GalleryIndexView
        zone="milestone"
        intro={galleryPage.intro}
        sections={galleryPage.sections}
        albums={albums}
        query={{ ...query, zone: "all" }}
        whatsappMessage={milestone.whatsappMessage}
      />
    </>
  );
}
