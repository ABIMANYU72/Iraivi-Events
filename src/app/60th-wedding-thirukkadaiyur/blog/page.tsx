import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { PostList } from "@/components/sections/PostList";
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
      <PageHero
        section="z2.blog.hero"
        id="blog-title"
        title={t(milestoneBlog.title)}
        intro={t(milestoneBlog.intro)}
        decor="kolam"
        strip={
          <div aria-hidden="true">
            <GopuramSkyline layer={2} />
          </div>
        }
      />
      <Section variant="sandal">
        {posts.length > 0 ? (
          <PostList
            featuredFirst
            rich
            sections={{ featured: "z2.blog.featured", list: "z2.blog.list" }}
            posts={posts.map((post) => toPostCard(post, "milestone"))}
          />
        ) : (
          <p className={styles.empty}>{t(milestoneBlog.emptyState)}</p>
        )}
      </Section>
    </>
  );
}
