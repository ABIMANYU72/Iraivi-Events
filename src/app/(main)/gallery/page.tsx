import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryIndexView } from "@/components/gallery/GalleryIndexView";
import { JsonLd } from "@/components/seo/JsonLd";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryCopy } from "@/content/gallery-copy";
import { galleryPage } from "@/content/main/galleryPage";
import { eventTypeOptions, getVisibleAlbums, parseGalleryQuery } from "@/lib/media/albums";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildMetadata, isIndexable } from "@/lib/seo";
import { t } from "@/lib/utils";

// The canonical is always /gallery, whatever filters are set. An empty gallery is noindex.
export function generateMetadata(): Metadata {
  if (!isGalleryEnabled()) return {};
  return buildMetadata({
    title: galleryPage.seo.title,
    description: galleryPage.seo.description,
    path: "/gallery",
    indexable: isIndexable() && getVisibleAlbums().length > 0,
  });
}

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** Zone 1: the albums of both zones. Each card opens the album page in the zone that owns it. */
export default async function GalleryPage({ searchParams }: PageProps) {
  if (!isGalleryEnabled()) notFound();
  const albums = getVisibleAlbums();
  const query = parseGalleryQuery(
    await searchParams,
    eventTypeOptions(albums).map((event) => event.slug),
  );
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: t(galleryCopy.title), path: "/gallery" }])} />
      <GalleryIndexView
        zone="main"
        intro={galleryPage.intro}
        sections={galleryPage.sections}
        albums={albums}
        query={query}
      />
    </>
  );
}
