import { layoutContent } from "@/content/main/layout";
import { absoluteUrl } from "@/lib/seo";
import { t } from "@/lib/utils";

export type BreadcrumbItem = { name: string; path: string };

/** schema.org BreadcrumbList. Home is added first; pass the trail below it. */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: t(layoutContent.breadcrumbHome), path: "/" }, ...items].map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      }),
    ),
  };
}
