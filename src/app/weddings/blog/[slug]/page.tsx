import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostList } from "@/components/sections/PostList";
import { BudgetHero } from "@/components/weddings-blog/BudgetHero";
import {
  BudgetTabs,
  BudgetWorksheet,
  DownloadCard,
  ExtraGuests,
  SplitBar,
} from "@/components/weddings-blog/BudgetParts";
import { RoadmapHero } from "@/components/weddings-blog/RoadmapHero";
import {
  ChecklistDownload,
  CompressedPlan,
  Roadmap,
} from "@/components/weddings-blog/RoadmapParts";
import { RunHero } from "@/components/weddings-blog/RunHero";
import {
  BackwardsClock,
  OverlapBox,
  RoleCards,
  RunSheetTable,
} from "@/components/weddings-blog/RunParts";
import { VenueHero } from "@/components/weddings-blog/VenueHero";
import {
  CapacityExample,
  DecideBox,
  HallCompare,
  NumberedQs,
  PdfDownload,
  RedFlagBox,
  VenueScorer,
} from "@/components/weddings-blog/VenueParts";
import { MenuHero } from "@/components/weddings-blog/MenuHero";
import {
  BatchCalc,
  Checklist,
  DataTable,
  FillTable,
  GuestTabs,
  MenuCard,
} from "@/components/weddings-blog/MenuParts";
import { ServiceHero } from "@/components/weddings-blog/ServiceHero";
import {
  Answer,
  AuthorBox,
  Card,
  CardGrid,
  CtaBox,
  FaqList,
  Formula,
  Level,
  Pending,
  Scorecard,
  ServiceMenu,
  SplitTable,
  Step,
  Steps,
  TrustBox,
} from "@/components/weddings-blog/ServiceParts";
import servicePost from "@/components/weddings-blog/ServicePost.module.css";
import { buildFaqJsonLd } from "@/lib/jsonld/faq";
import { en } from "@/lib/utils";
import { PostEndBand, PostLead, PostMdx } from "@/components/sections/PostParts";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { PostSidebarToc } from "@/components/zone1/PostSidebarToc";
import { enquiryHref, isBlogEnabled } from "@/config/navigation";
import { blogContent } from "@/content/main/blog";
import { weddingsBlog } from "@/content/weddings/blog";
import { formatPostDate, getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";
import { extractHeadings } from "@/lib/headings";
import { buildArticleJsonLd } from "@/lib/jsonld/article";
import { buildWeddingsBreadcrumb } from "@/lib/jsonld/weddingsBreadcrumb";
import { toPostCard } from "@/lib/postCards";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./post.module.css";

type PageProps = { params: Promise<{ slug: string }> };

// With the blog switched off no params are generated, so every post route is a 404.
export const dynamicParams = false;

const blogBase = zoneHref("weddings", "/blog");

export function generateStaticParams() {
  if (!isBlogEnabled("weddings")) return [];
  return getAllPosts("weddings").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  if (!isBlogEnabled("weddings")) return {};
  const post = getPostBySlug((await params).slug, getAllPosts("weddings"));
  if (!post) return {};
  return buildMetadata({
    title: post.seoTitle ?? post.title,
    description: post.description,
    path: `${blogBase}/${post.slug}`,
    type: "article",
    publishedTime: post.date,
  });
}

export default async function WeddingsBlogPostPage({ params }: PageProps) {
  if (!isBlogEnabled("weddings")) notFound();
  const posts = getAllPosts("weddings");
  const post = getPostBySlug((await params).slug, posts);
  if (!post) notFound();

  const related = getRelatedPosts(post, posts);
  const headings = extractHeadings(post.content);
  const tocHeadings = post.toc
    ? post.toc.flatMap(({ heading, label }) => {
        const match = headings.find((item) => item.text === heading);
        return match ? [{ id: match.id, text: label }] : [];
      })
    : headings;

  if (
    post.layout === "service" ||
    post.layout === "menu" ||
    post.layout === "venue" ||
    post.layout === "runsheet" ||
    post.layout === "budget" ||
    post.layout === "roadmap"
  ) {
    const levelsId = headings[2]?.id;
    const heroMeta = `${t(blogContent.by)} ${post.author} · ${formatPostDate(post.date)} · ${post.readingMinutes} ${t(blogContent.readingTime)}`;
    const components = {
      Answer,
      CardGrid,
      Card,
      ServiceMenu,
      Level,
      SplitTable,
      Formula,
      Pending,
      Steps,
      Step,
      Scorecard,
      MenuCard,
      VenueScorer,
      BackwardsClock,
      BudgetTabs,
      Roadmap,
      CompressedPlan,
      ChecklistDownload,
      BudgetWorksheet,
      DownloadCard,
      ExtraGuests,
      SplitBar,
      OverlapBox,
      RoleCards,
      RunSheetTable,
      CapacityExample,
      DecideBox,
      HallCompare,
      NumberedQs,
      PdfDownload,
      RedFlagBox,
      GuestTabs,
      BatchCalc,
      Checklist,
      DataTable,
      FillTable,
      TrustBox,
      CtaBox,
      Faq: () => <FaqList items={post.faqs ?? []} />,
      AuthorBox: () => <AuthorBox name={post.author} />,
    } as unknown as Record<string, React.ComponentType<never>>;
    return (
      <>
        <JsonLd
          data={[
            buildArticleJsonLd(post, blogBase),
            buildWeddingsBreadcrumb([
              { name: weddingsBlog.seo.title, path: blogBase },
              { name: post.title, path: `${blogBase}/${post.slug}` },
            ]),
            ...(post.faqs?.length
              ? [buildFaqJsonLd(post.faqs.map((f) => ({ question: en(f.q), answer: en(f.a) })))]
              : []),
          ]}
        />
        <ScrollProgress />
        {post.layout === "roadmap" ? (
          <RoadmapHero
            title={post.title}
            promise={post.lead}
            backHref={blogBase}
            backLabel={t(blogContent.backLabel)}
            meta={heroMeta}
            pdfHref={post.pdf?.href}
          />
        ) : post.layout === "budget" ? (
          <BudgetHero
            title={post.title}
            promise={post.lead}
            backHref={blogBase}
            backLabel={t(blogContent.backLabel)}
            meta={heroMeta}
            downloadHref="/downloads/iraivi-wedding-budget-worksheet.xlsx"
          />
        ) : post.layout === "runsheet" ? (
          <RunHero
            title={post.title}
            promise={post.lead}
            backHref={blogBase}
            backLabel={t(blogContent.backLabel)}
            meta={heroMeta}
          />
        ) : post.layout === "venue" ? (
          <VenueHero
            title={post.title}
            promise={post.lead}
            backHref={blogBase}
            backLabel={t(blogContent.backLabel)}
            meta={heroMeta}
            pdfHref={post.pdf?.href}
          />
        ) : post.layout === "menu" ? (
          <MenuHero
            title={post.title}
            promise={post.lead}
            backHref={blogBase}
            backLabel={t(blogContent.backLabel)}
            meta={heroMeta}
            plansId={headings[2]?.id}
          />
        ) : (
          <ServiceHero
            title={post.title}
            promise={post.lead}
            backHref={blogBase}
            backLabel={t(blogContent.backLabel)}
            meta={heroMeta}
            levelsId={levelsId}
          />
        )}
        <Section variant="ivory">
          <div className={servicePost.layout} data-has-toc="true">
            <aside className={servicePost.sidebar}>
              <PostSidebarToc label={t(blogContent.tocHeading)} headings={tocHeadings} />
            </aside>
            <article className={servicePost.column}>
              <div className={servicePost.prose}>
                <PostMdx source={post.content} extraComponents={components} />
              </div>
            </article>
          </div>
        </Section>
        {related.length > 0 ? (
          <Section variant="sandal" labelledBy="related-heading">
            <Heading level={2} id="related-heading">
              {t(blogContent.relatedHeading)}
            </Heading>
            <PostList rich mark="sprig" posts={related.map((p) => toPostCard(p, "weddings"))} />
          </Section>
        ) : null}
      </>
    );
  }

  return (
    <>
      <JsonLd
        data={[
          buildArticleJsonLd(post, blogBase),
          buildWeddingsBreadcrumb([
            { name: weddingsBlog.seo.title, path: blogBase },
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
            <PostEndBand enquiryHref={enquiryHref("weddings")} rich />
          </div>
        </div>
      </Section>
      {related.length > 0 ? (
        <Section variant="sandal" labelledBy="related-heading">
          <Heading level={2} id="related-heading">
            {t(blogContent.relatedHeading)}
          </Heading>
          <PostList rich mark="sprig" posts={related.map((post) => toPostCard(post, "weddings"))} />
        </Section>
      ) : null}
    </>
  );
}
