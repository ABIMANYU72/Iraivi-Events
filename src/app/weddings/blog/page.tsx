import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { JournalHero } from "@/components/weddings-blog/JournalHero";
import { JournalIndex } from "@/components/weddings-blog/JournalIndex";
import { JournalSoon } from "@/components/weddings-blog/JournalSoon";
import { enquiryHref, isBlogEnabled } from "@/config/navigation";
import { WEDDINGS_BASE } from "@/config/weddings";
import { blogContent } from "@/content/main/blog";
import { weddingsBlog } from "@/content/weddings/blog";
import { formatPostDate, getAllPosts } from "@/lib/blog";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";

export const metadata: Metadata = buildMetadata({
  title: weddingsBlog.seo.title,
  description: weddingsBlog.seo.description,
  path: `${WEDDINGS_BASE}/blog`,
});

export default function WeddingsBlogIndexPage() {
  if (!isBlogEnabled("weddings")) notFound();
  const cards = getAllPosts("weddings")
    .slice()
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
    .map((post) => ({
      href: zoneHref("weddings", `/blog/${post.slug}`),
      title: post.title,
      description: post.description,
      dateLabel: formatPostDate(post.date),
      isoDate: post.date,
      readingLabel: `${post.readingMinutes} ${t(blogContent.readingTime)}`,
      category: post.category ?? "Guides",
    }));

  return (
    <>
      <JsonLd
        data={buildWeddingsBreadcrumb([
          { name: weddingsBlog.seo.title, path: `${WEDDINGS_BASE}/blog` },
        ])}
      />
      <JournalHero intro={t(weddingsBlog.intro)} />
      <Section variant="sandal">
        {cards.length > 0 ? (
          <JournalIndex cards={cards} />
        ) : (
          <JournalSoon message={t(weddingsBlog.emptyState)} enquiryHref={enquiryHref("weddings")} />
        )}
      </Section>
    </>
  );
}
