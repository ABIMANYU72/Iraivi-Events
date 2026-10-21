import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestimonialsView } from "@/components/gallery/TestimonialsView";
import { JsonLd } from "@/components/seo/JsonLd";
import { isTestimonialsEnabled } from "@/config/navigation";
import { WEDDINGS_BASE, weddings } from "@/config/weddings";
import { testimonialsPage } from "@/content/weddings/galleryPage";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { getVisibleTestimonials, parseTestimonialEvent } from "@/lib/media/testimonials";
import { buildMetadata, isIndexable } from "@/lib/seo";

const path = `${WEDDINGS_BASE}/testimonials`;

// The canonical is always the plain path, whatever filters are set. An empty page is noindex.
export function generateMetadata(): Metadata {
  if (!isTestimonialsEnabled()) return {};
  return buildMetadata({
    title: testimonialsPage.seo.title,
    description: testimonialsPage.seo.description,
    path,
    indexable: isIndexable() && getVisibleTestimonials({ zone: "weddings" }).length > 0,
  });
}

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function WeddingsTestimonialsPage({ searchParams }: PageProps) {
  if (!isTestimonialsEnabled()) notFound();
  const items = getVisibleTestimonials({ zone: "weddings" });
  const params = await searchParams;
  return (
    <>
      <JsonLd data={buildWeddingsBreadcrumb([{ name: testimonialsPage.seo.title, path }])} />
      <TestimonialsView
        zone="weddings"
        intro={testimonialsPage.intro}
        sections={testimonialsPage.sections}
        items={items}
        query={{ event: parseTestimonialEvent(params.event, items), zone: "all" }}
        whatsappMessage={weddings.whatsappMessage}
      />
    </>
  );
}
