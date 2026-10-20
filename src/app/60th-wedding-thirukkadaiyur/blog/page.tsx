import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostList } from "@/components/sections/PostList";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section } from "@/components/ui/Section";
import { MILESTONE_BASE } from "@/config/milestone";
import { isBlogEnabled } from "@/config/navigation";
import { milestoneBlog } from "@/content/milestone/blog";
import { getAllPosts } from "@/lib/blog";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { toPostCard } from "@/lib/postCards";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./blog.module.css";

export const metadata: Metadata = buildMetadata({
  title: milestoneBlog.seo.title,
  description: milestoneBlog.seo.description,
  path: `${MILESTONE_BASE}/blog`,
});

export default function MilestoneBlogIndexPage() {
  if (!isBlogEnabled("milestone")) notFound();
  const posts = getAllPosts("milestone");

  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: milestoneBlog.seo.title, path: `${MILESTONE_BASE}/blog` },
        ])}
      />
      <Section variant="sandal" labelledBy="blog-title">
        <SectionHeader
          id="blog-title"
          level={1}
          ornament
          heading={t(milestoneBlog.title)}
          subheading={t(milestoneBlog.intro)}
        />
        {posts.length > 0 ? (
          <PostList posts={posts.map((post) => toPostCard(post, "milestone"))} />
        ) : (
          <p className={styles.empty}>{t(milestoneBlog.emptyState)}</p>
        )}
      </Section>
    </>
  );
}
