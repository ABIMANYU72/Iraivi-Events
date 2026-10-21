import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TestimonialsView } from "@/components/gallery/TestimonialsView";
import { JsonLd } from "@/components/seo/JsonLd";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
import { isTestimonialsEnabled } from "@/config/navigation";
import { testimonialsPage } from "@/content/milestone/galleryPage";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { getVisibleTestimonials, parseTestimonialEvent } from "@/lib/media/testimonials";
import { buildMetadata, isIndexable } from "@/lib/seo";

const path = `${MILESTONE_BASE}/testimonials`;

// The canonical is always the plain path, whatever filters are set. An empty page is noindex.
export function generateMetadata(): Metadata {
  if (!isTestimonialsEnabled()) return {};
  return buildMetadata({
    title: testimonialsPage.seo.title,
    description: testimonialsPage.seo.description,
    path,
    indexable: isIndexable() && getVisibleTestimonials({ zone: "milestone" }).length > 0,
  });
}

type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function MilestoneTestimonialsPage({ searchParams }: PageProps) {
  if (!isTestimonialsEnabled()) notFound();
  const items = getVisibleTestimonials({ zone: "milestone" });
  const params = await searchParams;
  return (
    <>
      <JsonLd data={buildMilestoneBreadcrumb([{ name: testimonialsPage.seo.title, path }])} />
      <TestimonialsView
        zone="milestone"
        intro={testimonialsPage.intro}
        sections={testimonialsPage.sections}
        items={items}
        query={{ event: parseTestimonialEvent(params.event, items), zone: "all" }}
        whatsappMessage={milestone.whatsappMessage}
      />
    </>
  );
}
