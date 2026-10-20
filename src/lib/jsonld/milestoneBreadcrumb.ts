import { MILESTONE_BASE } from "@/config/milestone";
import { milestoneLayout } from "@/content/milestone/layout";
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from "@/lib/jsonld/breadcrumb";
import { t } from "@/lib/utils";

/** Breadcrumb for Zone 2 pages: Home > Milestone Weddings > ...trail. */
export function buildMilestoneBreadcrumb(trail: BreadcrumbItem[]) {
  return buildBreadcrumbJsonLd([
    { name: t(milestoneLayout.breadcrumbRoot), path: MILESTONE_BASE },
    ...trail,
  ]);
}
