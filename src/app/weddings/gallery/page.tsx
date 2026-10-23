import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ZoneGalleryPage } from "@/components/gallery/GalleryPages";
import { JsonLd } from "@/components/seo/JsonLd";
import { WEDDINGS_BASE, weddings } from "@/config/weddings";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryPage } from "@/content/weddings/galleryPage";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { galleryHasItems, getVisibleGalleryServices } from "@/lib/media/gallery";
import { buildMetadata, isIndexable } from "@/lib/seo";

const path = `${WEDDINGS_BASE}/gallery`;

// An empty gallery is noindex.
export function generateMetadata(): Metadata {
  if (!isGalleryEnabled()) return {};
  return buildMetadata({
    title: galleryPage.seo.title,
    description: galleryPage.seo.description,
    path,
    indexable: isIndexable() && galleryHasItems("weddings"),
  });
}

export default function WeddingsGalleryPage() {
  if (!isGalleryEnabled()) notFound();
  return (
    <>
      <JsonLd data={buildWeddingsBreadcrumb([{ name: galleryPage.seo.title, path }])} />
      <ZoneGalleryPage
        zone="weddings"
        intro={galleryPage.intro}
        sections={galleryPage.sections}
        services={getVisibleGalleryServices("weddings")}
        whatsappMessage={weddings.whatsappMessage}
      />
    </>
  );
}
