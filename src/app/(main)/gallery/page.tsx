import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MainGalleryPage } from "@/components/gallery/GalleryPages";
import { JsonLd } from "@/components/seo/JsonLd";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryCopy } from "@/content/gallery-copy";
import { galleryPage } from "@/content/main/galleryPage";
import { galleryPage as milestonePage } from "@/content/milestone/galleryPage";
import { galleryPage as weddingsPage } from "@/content/weddings/galleryPage";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { galleryHasItems, getGalleryGroups } from "@/lib/media/gallery";
import { buildMetadata, isIndexable } from "@/lib/seo";
import { t } from "@/lib/utils";

// An empty gallery is noindex.
export function generateMetadata(): Metadata {
  if (!isGalleryEnabled()) return {};
  return buildMetadata({
    title: galleryPage.seo.title,
    description: galleryPage.seo.description,
    path: "/gallery",
    indexable: isIndexable() && galleryHasItems("all"),
  });
}

/**
 * Zone 1: both zones' galleries, grouped. Every group renders the same service sections as that
 * zone's own Gallery, from the same data.
 */
export default function GalleryPage() {
  if (!isGalleryEnabled()) notFound();
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: t(galleryCopy.title), path: "/gallery" }])} />
      <MainGalleryPage
        intro={galleryPage.intro}
        sections={galleryPage.sections}
        groups={getGalleryGroups()}
        serviceSections={{
          milestone: milestonePage.sections.service,
          weddings: weddingsPage.sections.service,
        }}
      />
    </>
  );
}
