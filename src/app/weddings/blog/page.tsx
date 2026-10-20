import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostList } from "@/components/sections/PostList";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { WEDDINGS_BASE } from "@/config/weddings";
import { isBlogEnabled } from "@/config/navigation";
import { weddingsBlog } from "@/content/weddings/blog";
import { getAllPosts } from "@/lib/blog";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { toPostCard } from "@/lib/postCards";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./blog.module.css";

export const metadata: Metadata = buildMetadata({
  title: weddingsBlog.seo.title,
  description: weddingsBlog.seo.description,
  path: `${WEDDINGS_BASE}/blog`,
});

export default function WeddingsBlogIndexPage() {
  if (!isBlogEnabled("weddings")) notFound();
  const posts = getAllPosts("weddings");

  return (
    <>
      <JsonLd
        data={buildWeddingsBreadcrumb([
          { name: weddingsBlog.seo.title, path: `${WEDDINGS_BASE}/blog` },
        ])}
      />
      <PageHero
        section="z3.blog.hero"
        id="blog-title"
        title={t(weddingsBlog.title)}
        intro={t(weddingsBlog.intro)}
        decor="garland"
      />
      <Section variant="sandal">
        {posts.length > 0 ? (
          <PostList
            featuredFirst
            rich
            mark="sprig"
            sections={{ featured: "z3.blog.featured", list: "z3.blog.list" }}
            posts={posts.map((post) => toPostCard(post, "weddings"))}
          />
        ) : (
          <p className={styles.empty}>{t(weddingsBlog.emptyState)}</p>
        )}
      </Section>
    </>
  );
}
