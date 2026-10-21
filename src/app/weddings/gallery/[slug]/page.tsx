import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlbumPageView } from "@/components/gallery/AlbumPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { WEDDINGS_BASE } from "@/config/weddings";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryCopy } from "@/content/gallery-copy";
import { layoutContent } from "@/content/main/layout";
import { galleryPage } from "@/content/weddings/galleryPage";
import { weddingsLayout } from "@/content/weddings/layout";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { getAlbum, getNeighbours, getVisibleAlbums } from "@/lib/media/albums";
import { buildMetadata, isIndexable } from "@/lib/seo";
import { t } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

// With ENABLE_GALLERY=false no params are generated, so every album route is a 404.
export function generateStaticParams() {
  if (!isGalleryEnabled()) return [];
  return getVisibleAlbums({ zone: "weddings" })
    .filter((album) => !album.fixture)
    .map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = isGalleryEnabled() ? getAlbum("weddings", slug) : undefined;
  if (!album) return {};
  return buildMetadata({
    title: `${t(album.title)}: ${galleryPage.seo.albumSuffix}`,
    description: t(album.summary),
    path: `${WEDDINGS_BASE}/gallery/${album.slug}`,
    indexable: isIndexable() && !album.fixture,
  });
}

export default async function WeddingsAlbumPage({ params }: PageProps) {
  if (!isGalleryEnabled()) notFound();
  const album = getAlbum("weddings", (await params).slug);
  if (!album) notFound();
  const { previous, next } = getNeighbours(album);
  return (
    <>
      <JsonLd
        data={buildWeddingsBreadcrumb([
          { name: t(galleryCopy.title), path: `${WEDDINGS_BASE}/gallery` },
          { name: t(album.title), path: `${WEDDINGS_BASE}/gallery/${album.slug}` },
        ])}
      />
      <AlbumPageView
        album={album}
        rootLabel={weddingsLayout.breadcrumbRoot}
        homeLabel={layoutContent.breadcrumbHome}
        sections={galleryPage.sections}
        previous={previous}
        next={next}
      />
    </>
  );
}
