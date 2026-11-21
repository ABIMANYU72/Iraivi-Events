import type { Metadata } from "next";
import { seo } from "@/config/seo";
import { site } from "@/config/site";

type BuildMetadataInput = {
  /** Page title without the site suffix; omit on the home page to use the default title. */
  title?: string;
  /** A complete title that skips the "%s | Iraivi Events" template */
  absoluteTitle?: string;
  description?: string;
  /** Path starting with "/" */
  path: string;
  ogImage?: string;
  type?: "website" | "article";
  publishedTime?: string;
  /** Override for tests; defaults to the SITE_INDEXABLE env value. */
  indexable?: boolean;
};

export function isIndexable(): boolean {
  // Indexable by default in production; set SITE_INDEXABLE=false to block crawlers (e.g. a staging copy).
  const flag = process.env.SITE_INDEXABLE;
  if (flag === "true") return true;
  if (flag === "false") return false;
  return process.env.NODE_ENV === "production";
}

export function absoluteUrl(path: string, base: string = site.url): string {
  return new URL(path, base.endsWith("/") ? base : `${base}/`).toString();
}

export function buildMetadata(input: BuildMetadataInput): Metadata {
  const description = input.description ?? seo.defaultDescription;
  const fullTitle =
    input.absoluteTitle ??
    (input.title ? seo.titleTemplate.replace("%s", input.title) : seo.defaultTitle);
  const canonical = absoluteUrl(input.path);
  const image = absoluteUrl(input.ogImage ?? seo.ogImage);
  const indexable = input.indexable ?? isIndexable();

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: site.name,
      locale: site.locale.replace("-", "_"),
      type: input.type ?? "website",
      images: [{ url: image, width: 1200, height: 630, alt: site.name }],
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
