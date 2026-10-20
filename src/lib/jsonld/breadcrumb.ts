import { absoluteUrl } from "@/lib/seo";

export type BreadcrumbItem = { name: string; path: string };

/** schema.org BreadcrumbList. The first item should be Home. */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
