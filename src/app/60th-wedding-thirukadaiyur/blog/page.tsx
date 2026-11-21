import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { BlogIndexHero } from "@/components/blog/BlogIndexHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { MILESTONE_BASE } from "@/config/milestone";
import { isBlogEnabled } from "@/config/navigation";
import { blogContent } from "@/content/main/blog";
import { milestoneBlog } from "@/content/milestone/blog";
import { formatPostDate, getAllPosts } from "@/lib/blog";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./blog.module.css";

export const metadata: Metadata = buildMetadata({
  title: milestoneBlog.seo.title,
  description: milestoneBlog.seo.description,
  path: `${MILESTONE_BASE}/blog`,
});

export default function MilestoneBlogIndexPage() {
  if (!isBlogEnabled("milestone")) notFound();
  const posts = getAllPosts("milestone")
    .slice()
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  const cards = posts.map((post, index) => ({
    href: zoneHref("milestone", `/blog/${post.slug}`),
    title: post.title,
    description: post.description,
    dateLabel: formatPostDate(post.date),
    isoDate: post.date,
    readingLabel: `${post.readingMinutes} ${t(blogContent.readingTime)}`,
    category: post.category ?? "Guides",
    layout: post.layout ?? "guide",
    order: post.order ?? index + 1,
  }));
  const categoryCount = new Set(cards.map((card) => card.category)).size;

  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: milestoneBlog.seo.title, path: `${MILESTONE_BASE}/blog` },
        ])}
      />
      <BlogIndexHero
        title={t(milestoneBlog.title)}
        intro={t(milestoneBlog.intro)}
        facts={[`${cards.length} guides`, `${categoryCount} topics`, "Thirukadaiyur"]}
      />
      <Section variant="sandal">
        {cards.length > 0 ? (
          <BlogIndex cards={cards} />
        ) : (
          <p className={styles.empty}>{t(milestoneBlog.emptyState)}</p>
        )}
      </Section>
    </>
  );
}
