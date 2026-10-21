import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestimonialsView } from "@/components/gallery/TestimonialsView";
import { JsonLd } from "@/components/seo/JsonLd";
import { isTestimonialsEnabled } from "@/config/navigation";
import { testimonialPageCopy } from "@/content/gallery-copy";
import { testimonialsPage } from "@/content/main/galleryPage";
import { parseZoneFilter } from "@/lib/caseStudies";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { getVisibleTestimonials, parseTestimonialEvent } from "@/lib/media/testimonials";
import { buildMetadata, isIndexable } from "@/lib/seo";
import { t } from "@/lib/utils";

// The canonical is always /testimonials, whatever filters are set. An empty page is noindex.
export function generateMetadata(): Metadata {
  if (!isTestimonialsEnabled()) return {};
  return buildMetadata({
    title: testimonialsPage.seo.title,
    description: testimonialsPage.seo.description,
    path: "/testimonials",
    indexable: isIndexable() && getVisibleTestimonials().length > 0,
  });
}

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** Zone 1: the testimonials of both zones. */
export default async function TestimonialsPage({ searchParams }: PageProps) {
  if (!isTestimonialsEnabled()) notFound();
  const items = getVisibleTestimonials();
  const params = await searchParams;
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t(testimonialPageCopy.title), path: "/testimonials" },
        ])}
      />
      <TestimonialsView
        zone="main"
        intro={testimonialsPage.intro}
        sections={testimonialsPage.sections}
        items={items}
        query={{
          event: parseTestimonialEvent(params.event, items),
          zone: parseZoneFilter(params.zone),
        }}
      />
    </>
  );
}
