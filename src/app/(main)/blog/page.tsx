import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogHub, type HubPost } from "@/components/blog-hub/BlogHub";
import { BlogHubHero, type HubDoor } from "@/components/blog-hub/BlogHubHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { isBlogEnabled } from "@/config/navigation";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { blogContent } from "@/content/main/blog";
import { blogHub } from "@/content/main/blogHub";
import { formatPostDate, getAllPosts, type BlogPost, type BlogZone } from "@/lib/blog";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./blog.module.css";

export const metadata: Metadata = buildMetadata({
  title: blogHub.seo.title,
  description: blogHub.seo.description,
  path: "/blog",
});

type HubZone = "milestone" | "weddings";

function postsFor(zone: HubZone): BlogPost[] {
  if (!isBlogEnabled(zone)) return [];
  return getAllPosts(zone as BlogZone)
    .slice()
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

function toHubPost(post: BlogPost, zone: HubZone): HubPost {
  return {
    href: zoneHref(zone, `/blog/${post.slug}`),
    title: post.title,
    description: post.description,
    dateLabel: formatPostDate(post.date),
    isoDate: post.date,
    readingLabel: `${post.readingMinutes} ${t(blogContent.readingTime)}`,
    zone,
    zoneLabel: blogHub.zones[zone].label,
    category: post.category ?? "Guides",
  };
}

/** The main blog gathers the Milestone and Weddings guides; the main zone has no posts of its own. */
export default function BlogIndexPage() {
  if (!isBlogEnabled("main")) notFound();

  const milestone = postsFor("milestone");
  const weddings = postsFor("weddings");
  const hubPosts: HubPost[] = [
    ...milestone.map((post) => toHubPost(post, "milestone")),
    ...weddings.map((post) => toHubPost(post, "weddings")),
  ].sort((a, b) => b.isoDate.localeCompare(a.isoDate));

  const door = (zone: HubZone, list: BlogPost[]): HubDoor => ({
    zone,
    ...blogHub.zones[zone],
    count: list.length,
    startHref: list[0] ? zoneHref(zone, `/blog/${list[0].slug}`) : undefined,
    startTitle: list[0]?.title,
  });
  const doors = [door("milestone", milestone), door("weddings", weddings)].filter(
    (item) => item.count > 0,
  );

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([{ name: blogContent.seo.title, path: "/blog" }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: blogHub.seo.title,
            description: blogHub.seo.description,
            url: absoluteUrl("/blog"),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: hubPosts.map((post, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: absoluteUrl(post.href),
                name: post.title,
              })),
            },
          },
        ]}
      />
      <BlogHubHero
        eyebrow={t(blogHub.eyebrow)}
        title={t(blogHub.title)}
        intro={t(blogHub.intro)}
        total={hubPosts.length}
        doors={doors}
      />
      <Section variant="sandal" dataSection={hubPosts.length > 0 ? undefined : "z1.blog.empty"}>
        {hubPosts.length > 0 ? (
          <BlogHub
            posts={hubPosts}
            zoneLabels={{
              milestone: blogHub.zones.milestone.label,
              weddings: blogHub.zones.weddings.label,
            }}
            searchLabel={t(blogHub.searchLabel)}
            searchPlaceholder={t(blogHub.searchPlaceholder)}
            noResults={t(blogHub.noResults)}
          />
        ) : (
          <p className={styles.empty}>{t(blogHub.emptyState)}</p>
        )}
      </Section>
    </>
  );
}
