import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";

export const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog", "main");

export const blogFrontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(300),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "must be a date in YYYY-MM-DD format"),
  author: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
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
export function getRelatedPosts(post: BlogPost, all: BlogPost[], limit = 3): BlogPost[] {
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

let cache: BlogPost[] | undefined;

/** Reads every post from disk. A malformed post throws, which fails the build. */
export function getAllPosts(dir: string = BLOG_DIR): BlogPost[] {
  if (dir === BLOG_DIR && cache && process.env.NODE_ENV === "production") return cache;
  if (!fs.existsSync(dir)) return [];
  const posts = fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => parsePost(file, fs.readFileSync(path.join(dir, file), "utf8")));
  const published = selectPublished(posts);
  if (dir === BLOG_DIR) cache = published;
  return published;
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
