import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryIndexView } from "@/components/gallery/GalleryIndexView";
import { JsonLd } from "@/components/seo/JsonLd";
import { WEDDINGS_BASE, weddings } from "@/config/weddings";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryPage } from "@/content/weddings/galleryPage";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { eventTypeOptions, getVisibleAlbums, parseGalleryQuery } from "@/lib/media/albums";
import { buildMetadata, isIndexable } from "@/lib/seo";

const path = `${WEDDINGS_BASE}/gallery`;

// The canonical is always the plain path, whatever filters are set. An empty gallery is noindex.
export function generateMetadata(): Metadata {
  if (!isGalleryEnabled()) return {};
  return buildMetadata({
    title: galleryPage.seo.title,
    description: galleryPage.seo.description,
    path,
    indexable: isIndexable() && getVisibleAlbums({ zone: "weddings" }).length > 0,
  });
}

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function WeddingsGalleryPage({ searchParams }: PageProps) {
  if (!isGalleryEnabled()) notFound();
  const albums = getVisibleAlbums({ zone: "weddings" });
  const query = parseGalleryQuery(
    await searchParams,
    eventTypeOptions(albums).map((event) => event.slug),
  );
  return (
    <>
      <JsonLd data={buildWeddingsBreadcrumb([{ name: galleryPage.seo.title, path }])} />
      <GalleryIndexView
        zone="weddings"
        intro={galleryPage.intro}
        sections={galleryPage.sections}
        albums={albums}
        query={{ ...query, zone: "all" }}
        whatsappMessage={weddings.whatsappMessage}
      />
    </>
  );
}
