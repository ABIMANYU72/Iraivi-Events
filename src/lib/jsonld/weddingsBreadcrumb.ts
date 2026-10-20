import { WEDDINGS_BASE } from "@/config/weddings";
import { weddingsLayout } from "@/content/weddings/layout";
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from "@/lib/jsonld/breadcrumb";
import { t } from "@/lib/utils";

/** Breadcrumb for Zone 3 pages: Home > Weddings by Iraivi Events > ...trail. */
export function buildWeddingsBreadcrumb(trail: BreadcrumbItem[]) {
  return buildBreadcrumbJsonLd([
    { name: t(weddingsLayout.breadcrumbRoot), path: WEDDINGS_BASE },
    ...trail,
  ]);
}
