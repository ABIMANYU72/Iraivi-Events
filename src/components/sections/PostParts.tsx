import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { ReactNode } from "react";
import { Heading } from "@/components/ui/Heading";
import { contact, telHref } from "@/config/contact";
import { blogContent } from "@/content/main/blog";
import { extractHeadings } from "@/lib/headings";
import { t } from "@/lib/utils";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import styles from "./PostParts.module.css";

/** One-sentence lead line shown above the body of a post. */
export function PostLead({
  text,
  pull = false,
  dropCap = false,
}: {
  text?: string;
  pull?: boolean;
  /** Zone 2: the lead line opens with a large gold initial */
  dropCap?: boolean;
}) {
  if (!text) return null;
  return (
    <p
      className={`${styles.lead} ${pull ? styles.pull : ""} ${dropCap ? styles.dropCap : ""}`}
      data-section="post-lead"
    >
      {text}
    </p>
  );
}

/** "In this article": links to the post's ## headings. Hidden when the post has none. */
export function PostToc({ source }: { source: string }) {
  const headings = extractHeadings(source);
  if (headings.length === 0) return null;
  return (
    <nav className={styles.toc} aria-labelledby="post-toc-heading" data-section="post-toc">
      <Heading level={2} size={3} id="post-toc-heading">
        {t(blogContent.tocHeading)}
      </Heading>
      <ol>
        {headings.map((heading) => (
          <li key={heading.id}>
            <a href={`#${heading.id}`}>{heading.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Renders the post, giving each ## heading the id the table of contents links to. */
export function PostMdx({
  source,
  extraComponents,
}: {
  source: string;
  /** Extra MDX components, such as the pillar guide's tables and graphics */
  extraComponents?: Record<string, React.ComponentType<never>>;
}) {
  const headings = extractHeadings(source);
  let next = 0;
  const components = {
    ...extraComponents,
    h2: ({ children }: { children?: ReactNode }) => <h2 id={headings[next++]?.id}>{children}</h2>,
  };
  return (
    <MDXRemote
      source={source}
      components={components}
      // Posts live in the repository, so JSX props such as questions={[...]} are allowed.
      // Dangerous globals (eval, process, ...) stay blocked.
      options={{ blockJS: false, mdxOptions: { remarkPlugins: [remarkGfm] } }}
    />
  );
}

/** "Ready to plan? Call ... or send an enquiry." at the end of every post. */
export function PostEndBand({
  enquiryHref,
  rich = false,
  diya = false,
}: {
  enquiryHref: string;
  rich?: boolean;
  /** Zone 2: a lit diya at the start of the band */
  diya?: boolean;
}) {
  const band = blogContent.endBand;
  return (
    <p
      className={`${styles.endBand} ${rich ? styles.endBandRich : ""}`}
      data-testid="post-cta"
      data-section="post-end"
    >
      {diya ? <DiyaGlow size={44} className={styles.endDiya} /> : null}
      {t(band.prefix)} <a href={telHref}>{contact.phoneDisplay}</a> {t(band.middle)}{" "}
      <Link href={enquiryHref}>{t(band.linkLabel)}</Link>
      {t(band.suffix)}
    </p>
  );
}
