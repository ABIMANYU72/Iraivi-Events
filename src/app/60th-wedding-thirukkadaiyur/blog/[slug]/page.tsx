import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostList } from "@/components/sections/PostList";
import { PostEndBand, PostLead, PostMdx } from "@/components/sections/PostParts";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { PostSidebarToc } from "@/components/zone1/PostSidebarToc";
import { enquiryHref, isBlogEnabled } from "@/config/navigation";
import { blogContent } from "@/content/main/blog";
import { milestoneBlog } from "@/content/milestone/blog";
import { formatPostDate, getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { extractHeadings } from "@/lib/headings";
import { buildArticleJsonLd } from "@/lib/jsonld/article";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { toPostCard } from "@/lib/postCards";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./post.module.css";

type PageProps = { params: Promise<{ slug: string }> };

// With the blog switched off no params are generated, so every post route is a 404.
export const dynamicParams = false;

const blogBase = zoneHref("milestone", "/blog");

export function generateStaticParams() {
  if (!isBlogEnabled("milestone")) return [];
  return getAllPosts("milestone").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  if (!isBlogEnabled("milestone")) return {};
  const post = getPostBySlug((await params).slug, getAllPosts("milestone"));
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `${blogBase}/${post.slug}`,
    type: "article",
    publishedTime: post.date,
  });
}

export default async function MilestoneBlogPostPage({ params }: PageProps) {
  if (!isBlogEnabled("milestone")) notFound();
  const posts = getAllPosts("milestone");
  const post = getPostBySlug((await params).slug, posts);
  if (!post) notFound();

  const related = getRelatedPosts(post, posts);
  const headings = extractHeadings(post.content);

  return (
    <>
      <JsonLd
        data={[
          buildArticleJsonLd(post, blogBase),
          buildMilestoneBreadcrumb([
            { name: milestoneBlog.seo.title, path: blogBase },
            { name: post.title, path: `${blogBase}/${post.slug}` },
          ]),
        ]}
      />
      <ScrollProgress />
      <Section variant="sandal" labelledBy="post-title" narrow>
        <p>
          <Link href={blogBase}>{t(blogContent.backLabel)}</Link>
        </p>
        <Heading level={1} id="post-title">
          {post.title}
        </Heading>
        <p className={styles.meta}>
          {t(blogContent.by)} {post.author}
          <span aria-hidden="true"> · </span>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true"> · </span>
          {post.readingMinutes} {t(blogContent.readingTime)}
        </p>
      </Section>
      <Section variant="ivory">
        <div className={styles.layout} data-has-toc={headings.length > 0}>
          <aside className={styles.sidebar}>
            <PostSidebarToc label={t(blogContent.tocHeading)} headings={headings} />
          </aside>
          <div className={styles.column}>
            <PostLead text={post.lead} dropCap />
            <article className={styles.prose}>
              <PostMdx source={post.content} />
            </article>
            <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
          </div>
        </div>
      </Section>
      {related.length > 0 ? (
        <Section variant="sandal" labelledBy="related-heading">
          <Heading level={2} id="related-heading">
            {t(blogContent.relatedHeading)}
          </Heading>
          <PostList rich posts={related.map((post) => toPostCard(post, "milestone"))} />
        </Section>
      ) : null}
    </>
  );
}
