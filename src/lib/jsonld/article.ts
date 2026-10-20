import { seo } from "@/config/seo";
import { site } from "@/config/site";
import type { BlogPost } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

export function buildArticleJsonLd(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: post.author },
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
