import MainLayout from "@/app/(main)/layout";
import MilestoneLayout from "@/app/60th-wedding-thirukadaiyur/layout";
import WeddingsLayout from "@/app/weddings/layout";
import type { Zone } from "@/config/navigation";

const LAYOUTS = { main: MainLayout, milestone: MilestoneLayout, weddings: WeddingsLayout };

export type OriginSearchParams = Promise<{ from?: string | string[] }>;

/**
 * For the pages all three sites share (Contact, Privacy Policy): the site the visitor came from
 * (?from=), whose navbar and footer surround the page. Anything else means the main site.
 */
export async function originSite(searchParams: OriginSearchParams) {
  const { from } = await searchParams;
  const zone: Zone = from === "milestone" || from === "weddings" ? from : "main";
  return { zone, Layout: LAYOUTS[zone] };
}
