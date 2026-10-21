import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlbumPageView } from "@/components/gallery/AlbumPageView";
import { JsonLd } from "@/components/seo/JsonLd";
import { MILESTONE_BASE } from "@/config/milestone";
import { isGalleryEnabled } from "@/config/navigation";
import { galleryCopy } from "@/content/gallery-copy";
import { layoutContent } from "@/content/main/layout";
import { galleryPage } from "@/content/milestone/galleryPage";
import { milestoneLayout } from "@/content/milestone/layout";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { getAlbum, getNeighbours, getVisibleAlbums } from "@/lib/media/albums";
import { buildMetadata, isIndexable } from "@/lib/seo";
import { t } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

// With ENABLE_GALLERY=false no params are generated, so every album route is a 404.
export function generateStaticParams() {
  if (!isGalleryEnabled()) return [];
  return getVisibleAlbums({ zone: "milestone" })
    .filter((album) => !album.fixture)
    .map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const album = isGalleryEnabled() ? getAlbum("milestone", slug) : undefined;
  if (!album) return {};
  return buildMetadata({
    title: `${t(album.title)}: ${galleryPage.seo.albumSuffix}`,
    description: t(album.summary),
    path: `${MILESTONE_BASE}/gallery/${album.slug}`,
    indexable: isIndexable() && !album.fixture,
  });
}

export default async function MilestoneAlbumPage({ params }: PageProps) {
  if (!isGalleryEnabled()) notFound();
  const album = getAlbum("milestone", (await params).slug);
  if (!album) notFound();
  const { previous, next } = getNeighbours(album);
  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: t(galleryCopy.title), path: `${MILESTONE_BASE}/gallery` },
          { name: t(album.title), path: `${MILESTONE_BASE}/gallery/${album.slug}` },
        ])}
      />
      <AlbumPageView
        album={album}
        rootLabel={milestoneLayout.breadcrumbRoot}
        homeLabel={layoutContent.breadcrumbHome}
        sections={galleryPage.sections}
        previous={previous}
        next={next}
      />
    </>
  );
}
