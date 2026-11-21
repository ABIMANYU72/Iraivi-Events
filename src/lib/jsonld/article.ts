import { seo } from "@/config/seo";
import { site } from "@/config/site";
import type { BlogPost } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

/** `blogBase` is the blog index path of the zone, for example "/blog" or "/60th-wedding-thirukadaiyur/blog". */
export function buildArticleJsonLd(post: BlogPost, blogBase: string = "/blog") {
  const url = absoluteUrl(`${blogBase}/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    // A named writer is a Person; the team byline used by the older posts stays an Organization.
    author: {
      "@type": post.author.toLowerCase().split(" ").includes("team") ? "Organization" : "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: absoluteUrl(seo.ogImage) },
    },
    image: absoluteUrl(seo.ogImage),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    keywords: post.tags.join(", "),
  };
}
