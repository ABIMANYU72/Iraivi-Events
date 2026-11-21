import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideHero } from "@/components/blog/GuideHero";
import { ChildrenChecklist } from "@/components/blog/ChildrenChecklist";
import { QuestionAccordion, splitSections } from "@/components/blog/QuestionAccordion";
import { CateringGuide, parsePlans } from "@/components/blog/CateringGuide";
import { CateringHero } from "@/components/blog/CateringHero";
import { StoryGuide } from "@/components/blog/StoryGuide";
import { StoryHero } from "@/components/blog/StoryHero";
import { GlossaryGuide } from "@/components/blog/GlossaryGuide";
import { JourneyGuide } from "@/components/blog/JourneyGuide";
import { TimelineGuide } from "@/components/blog/TimelineGuide";
import { StayGuide } from "@/components/blog/StayGuide";
import { ChecklistBoard } from "@/components/blog/ChecklistBoard";
import { HandleItBand } from "@/components/blog/HandleItBand";
import { CompareHero } from "@/components/blog/CompareHero";
import { ElderGuide } from "@/components/blog/ElderGuide";
import { guideComponents } from "@/components/blog/PillarGuideParts";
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
    title: post.seoTitle ?? post.title,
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
  const allHeadings = extractHeadings(post.content);
  const headings = post.toc
    ? post.toc.flatMap(({ heading, label }) => {
        const match = allHeadings.find((item) => item.text === heading);
        return match ? [{ id: match.id, text: label }] : [];
      })
    : allHeadings;

  const { intro, sections } = splitSections(post.content);
  const planSection = sections.find((item) => /^3\./.test(item.title));
  const cateringPlans = planSection ? parsePlans(planSection.body).plans : [];
  const restSource = sections.map((item) => `## ${item.title}\n\n${item.body}`).join("\n\n");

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
      {post.layout === "story" ? (
        <StoryHero
          title={post.title}
          lead={post.lead}
          backHref={blogBase}
          backLabel={t(blogContent.backLabel)}
          tags={post.tags}
          meta={`${t(blogContent.by)} ${post.author} · ${post.readingMinutes} ${t(blogContent.readingTime)}`}
          dateTime={post.date}
          dateLabel={formatPostDate(post.date)}
        />
      ) : post.layout === "catering" ? (
        <CateringHero
          title={post.title}
          lead={post.lead}
          backHref={blogBase}
          backLabel={t(blogContent.backLabel)}
          meta={`${t(blogContent.by)} ${post.author} · ${post.readingMinutes} ${t(blogContent.readingTime)}`}
          dateTime={post.date}
          dateLabel={formatPostDate(post.date)}
          plans={cateringPlans}
        />
      ) : post.layout === "compare" && post.compareCards ? (
        <CompareHero
          title={post.title}
          lead={post.lead}
          backHref={blogBase}
          backLabel={t(blogContent.backLabel)}
          meta={`${t(blogContent.by)} ${post.author} · ${post.readingMinutes} ${t(blogContent.readingTime)}`}
          dateTime={post.date}
          dateLabel={formatPostDate(post.date)}
          cards={post.compareCards}
        />
      ) : (
        <GuideHero
          title={post.title}
          backHref={blogBase}
          backLabel={t(blogContent.backLabel)}
          tags={post.tags}
          meta={`${t(blogContent.by)} ${post.author} · ${post.readingMinutes} ${t(blogContent.readingTime)}`}
          dateTime={post.date}
          dateLabel={formatPostDate(post.date)}
          layout={post.layout}
          question={post.heroQuestion}
        />
      )}
      {post.layout === "story" ? (
        <Section variant="ivory">
          <StoryGuide source={post.content} components={guideComponents} />
          <div className={styles.stayColumn} style={{ margin: "0 auto" }}>
            <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
          </div>
        </Section>
      ) : post.layout === "glossary" ? (
        <Section variant="ivory">
          <div className={styles.stayColumn}>
            <PostLead text={post.lead} dropCap />
            <GlossaryGuide source={post.content} components={guideComponents} />
            <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
          </div>
        </Section>
      ) : post.layout === "journey" ? (
        <Section variant="ivory">
          <div className={styles.stayColumn}>
            <PostLead text={post.lead} dropCap />
            <JourneyGuide source={post.content} components={guideComponents} />
            <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
          </div>
        </Section>
      ) : post.layout === "timeline" ? (
        <Section variant="ivory">
          <div className={styles.stayColumn}>
            <PostLead text={post.lead} dropCap />
            <TimelineGuide source={post.content} components={guideComponents} />
            <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
          </div>
        </Section>
      ) : post.layout === "catering" ? (
        <Section variant="ivory">
          <div className={styles.stayColumn}>
            <CateringGuide source={post.content} components={guideComponents} />
            <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
          </div>
        </Section>
      ) : post.layout === "stay" ? (
        <Section variant="ivory">
          <div className={styles.stayColumn}>
            <PostLead text={post.lead} dropCap />
            <StayGuide source={post.content} components={guideComponents} />
            <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
          </div>
        </Section>
      ) : post.layout === "checklist" && post.checklistGroups && post.pdf ? (
        <Section variant="ivory">
          <div className={styles.checklistColumn}>
            <div className={styles.prose}>
              <PostMdx source={intro} extraComponents={guideComponents} />
            </div>
            <ChecklistBoard
              groups={post.checklistGroups}
              pdf={post.pdf}
              storageKey={`checklist:${post.slug}`}
            />
            <HandleItBand message="Hello Iraivi Events, I would like help arranging our ceremony at Thirukadaiyur." />
            <div className={styles.prose}>
              <PostMdx source={restSource} extraComponents={guideComponents} />
            </div>
          </div>
        </Section>
      ) : post.layout === "elder" ? (
        <>
          <ElderGuide
            source={post.content}
            lead={post.lead}
            careHeadings={post.careHeadings ?? []}
            carePlanHeading={post.carePlanHeading}
            components={guideComponents}
          />
          <Section variant="ivory">
            <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
          </Section>
        </>
      ) : post.layout === "accordion" ? (
        <Section variant="ivory">
          <div className={styles.layout} data-has-toc={Boolean(post.checklist)}>
            <div className={styles.accordionColumn}>
              <PostLead text={post.lead} dropCap />
              <div className={styles.prose}>
                <PostMdx source={intro} extraComponents={guideComponents} />
              </div>
              <QuestionAccordion sections={sections} components={guideComponents} />
              <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
            </div>
            {post.checklist ? (
              <aside className={styles.sidebar}>
                <ChildrenChecklist title={post.checklist.title} items={post.checklist.items} />
              </aside>
            ) : null}
          </div>
        </Section>
      ) : (
        <Section variant="ivory">
          <div className={styles.layout} data-has-toc={headings.length > 0}>
            <div className={styles.column}>
              <PostLead text={post.layout === "compare" ? undefined : post.lead} dropCap />
              <article className={styles.prose}>
                <PostMdx source={post.content} extraComponents={guideComponents} />
              </article>
              <PostEndBand enquiryHref={enquiryHref("milestone")} rich diya />
            </div>
            <aside className={styles.sidebar}>
              <PostSidebarToc label={t(blogContent.tocHeading)} headings={headings} />
            </aside>
          </div>
        </Section>
      )}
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
