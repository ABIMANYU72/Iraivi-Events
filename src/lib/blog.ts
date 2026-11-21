import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";

export type BlogZone = "main" | "milestone" | "weddings";

const BLOG_ROOT = path.join(process.cwd(), "src", "content", "blog");

/** Each zone keeps its posts in its own folder: src/content/blog/<zone>/ */
export function blogDir(zone: BlogZone): string {
  return path.join(BLOG_ROOT, zone);
}

export const BLOG_DIR = blogDir("main");

export const blogFrontmatterSchema = z.object({
  title: z.string().min(1),
  /** Search-result title tag, when it should differ from the on-page H1 */
  seoTitle: z.string().min(1).optional(),
  description: z.string().min(1).max(300),
  /** One-sentence lead line shown above the post body */
  lead: z.string().min(1).max(200).optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "must be a date in YYYY-MM-DD format"),
  author: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  /** "accordion" renders the post as clickable question blocks; default is the long-scroll guide */
  layout: z
    .enum([
      "guide",
      "accordion",
      "elder",
      "compare",
      "checklist",
      "stay",
      "catering",
      "timeline",
      "journey",
      "glossary",
      "story",
      "service",
      "menu",
      "venue",
      "runsheet",
      "budget",
      "roadmap",
    ])
    .optional(),
  /** Large question shown above the title in the post header */
  heroQuestion: z.string().min(1).optional(),
  /** Position in the series, for the blog index (lowest first) */
  order: z.number().int().optional(),
  /** Group on the blog index, such as "Ceremonies" or "Planning" */
  category: z.string().min(1).optional(),
  /** Items for the highlighted checklist box beside an accordion post */
  checklist: z
    .object({ title: z.string().min(1), items: z.array(z.string().min(1)).min(1) })
    .optional(),
  /** Elder layout: exact ## headings shown as soft-green "Comfort & care" sections */
  careHeadings: z.array(z.string().min(1)).optional(),
  /** Elder layout: the ## heading whose bullet list becomes the Care Plan box */
  carePlanHeading: z.string().min(1).optional(),
  /** Compare layout: the three big cards in the post header */
  compareCards: z
    .array(
      z.object({
        age: z.string().min(1),
        name: z.string().min(1),
        line: z.string().min(1),
        href: z.string().min(1),
        tone: z.enum(["maroon", "gold", "green"]),
      }),
    )
    .optional(),
  /** Checklist layout: time-grouped tick boxes and the printable PDF */
  checklistGroups: z
    .array(
      z.object({
        title: z.string().min(1),
        time: z.string().min(1),
        items: z.array(z.string().min(1)).min(1),
        note: z.string().optional(),
        link: z.object({ label: z.string().min(1), href: z.string().min(1) }).optional(),
      }),
    )
    .optional(),
  /** Short FAQ shown at the end of the post and published as FAQ structured data */
  faqs: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })).optional(),
  pdf: z.object({ href: z.string().min(1), label: z.string().min(1) }).optional(),
  /** Headings to list in the side table of contents, with a short label. Omit to list every ## heading. */
  toc: z.array(z.object({ heading: z.string().min(1), label: z.string().min(1) })).optional(),
  status: z.enum(["confirmed", "draft"]),
});

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;

export type BlogPost = BlogFrontmatter & {
  slug: string;
  content: string;
  readingMinutes: number;
};

export class BlogFrontmatterError extends Error {
  constructor(file: string, issues: string[]) {
    super(
      `Invalid blog frontmatter in ${file}:\n${issues.map((issue) => `  - ${issue}`).join("\n")}`,
    );
    this.name = "BlogFrontmatterError";
  }
}

/** Parses and validates one MDX file. Throws BlogFrontmatterError with a readable message. */
export function parsePost(file: string, raw: string): BlogPost {
  const { data, content } = matter(raw);
  // gray-matter turns unquoted YAML dates into Date objects; normalise them back to a string.
  const normalised = {
    ...data,
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date,
  };
  const result = blogFrontmatterSchema.safeParse(normalised);
  if (!result.success) {
    throw new BlogFrontmatterError(
      file,
      result.error.issues.map(
        (issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`,
      ),
    );
  }
  return {
    ...result.data,
    slug: file.replace(/\.mdx?$/, ""),
    content,
    readingMinutes: Math.max(1, Math.ceil(readingTime(content).minutes)),
  };
}

/** Only confirmed posts are published. Newest first. */
export function selectPublished(posts: BlogPost[]): BlogPost[] {
  return posts
    .filter((post) => post.status === "confirmed")
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Other posts that share at least one tag, most shared tags first, then newest. */
export function getRelatedPosts(post: BlogPost, all: BlogPost[], limit = 2): BlogPost[] {
  return all
    .filter((other) => other.slug !== post.slug)
    .map((other) => ({
      other,
      shared: other.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || b.other.date.localeCompare(a.other.date))
    .slice(0, limit)
    .map(({ other }) => other);
}

const cache = new Map<BlogZone, BlogPost[]>();

/** Reads and validates every post in a folder. A malformed post throws, which fails the build. */
export function readPostsFromDir(dir: string): BlogPost[] {
  if (!fs.existsSync(dir)) return [];
  const posts = fs
    .readdirSync(dir)
    .filter((file) => /.mdx?$/.test(file))
    .map((file) => parsePost(file, fs.readFileSync(path.join(dir, file), "utf8")));
  return selectPublished(posts);
}

/** Published posts for a zone, newest first. */
export function getAllPosts(zone: BlogZone = "main"): BlogPost[] {
  const cached = cache.get(zone);
  if (cached && process.env.NODE_ENV === "production") return cached;
  const posts = readPostsFromDir(blogDir(zone));
  cache.set(zone, posts);
  return posts;
}

export function getPostBySlug(
  slug: string,
  posts: BlogPost[] = getAllPosts(),
): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string, locale = "en-IN"): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
