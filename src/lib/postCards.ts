import type { PostCardData } from "@/components/sections/PostCard";
import { blogContent } from "@/content/main/blog";
import { formatPostDate, type BlogPost } from "@/lib/blog";
import { t } from "@/lib/utils";
import { zoneHref, type HrefZone } from "@/lib/zoneHref";

export function toPostCard(post: BlogPost, zone: HrefZone = "main"): PostCardData {
  return {
    href: zoneHref(zone, `/blog/${post.slug}`),
    title: post.title,
    description: post.description,
    dateLabel: formatPostDate(post.date),
    isoDate: post.date,
    readingLabel: `${post.readingMinutes} ${t(blogContent.readingTime)}`,
    tags: post.tags,
  };
}
