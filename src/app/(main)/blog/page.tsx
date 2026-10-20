import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotebookLotus } from "@/components/graphics/NotebookLotus";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { PostList } from "@/components/sections/PostList";
import { Section } from "@/components/ui/Section";
import { features } from "@/config/features";
import { blogContent } from "@/content/main/blog";
import { getAllPosts } from "@/lib/blog";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { toPostCard } from "@/lib/postCards";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./blog.module.css";

export const metadata: Metadata = buildMetadata({
  title: blogContent.seo.title,
  description: blogContent.seo.description,
  path: "/blog",
});

export default function BlogIndexPage() {
  if (!features.ENABLE_BLOG) notFound();
  const posts = getAllPosts();

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: blogContent.seo.title, path: "/blog" }])} />
      <PageHero
        section="z1.blog.hero"
        id="blog-title"
        title={t(blogContent.title)}
        intro={t(blogContent.intro)}
        align="start"
        aside={<NotebookLotus className={styles.notebook} />}
        wave
      />
      <Section variant="sandal" dataSection={posts.length > 0 ? undefined : "z1.blog.empty"}>
        {posts.length > 0 ? (
          <PostList
            featuredFirst
            rich
            sections={{ featured: "z1.blog.featured", list: "z1.blog.list" }}
            posts={posts.map((post) => toPostCard(post))}
          />
        ) : (
          <p className={styles.empty}>{t(blogContent.emptyState)}</p>
        )}
      </Section>
    </>
  );
}
