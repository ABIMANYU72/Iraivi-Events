import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { telHref, whatsappHref } from "@/config/contact";
import { getCrossZone } from "@/config/crossZone";
import { milestone } from "@/config/milestone";
import { backLinks, getNavItems } from "@/config/navigation";
import { layoutContent } from "@/content/main/layout";
import { milestoneLayout } from "@/content/milestone/layout";
import { t } from "@/lib/utils";

/** Zone 2 (Milestone Weddings). Same palette as Zone 1; only the chrome and content differ. */
export default function MilestoneLayout({ children }: { children: ReactNode }) {
  const items = getNavItems("milestone");
  const footer = milestoneLayout.footer;
  const waHref = whatsappHref(milestone.whatsappMessage);
  const cross = getCrossZone("milestone");
  const backLink = backLinks.milestone;

  return (
    <div data-zone="milestone">
      <SiteShell
        skipLinkLabel={t(layoutContent.skipLink)}
        announcementDismissLabel={t(layoutContent.dismissAnnouncement)}
        backToTopLabel={t(layoutContent.backToTop)}
        announcement={t(milestoneLayout.announcement)}
        navbar={{
          items,
          navLabel: t(layoutContent.navLabel),
          menuOpenLabel: t(layoutContent.menuOpen),
          menuCloseLabel: t(layoutContent.menuClose),
          callLabel: t(layoutContent.callButton),
          callHref: telHref,
          whatsappLabel: t(layoutContent.whatsappButton),
          whatsappHref: waHref,
          zoneHeading: t(cross.footerHeading),
          zoneLinks: cross.links.map((link) => ({ label: t(link.label), href: link.href })),
          backLink,
          zoneLogo: {
            src: "/images/logos/Milestone_Wedding_Logo.webp",
            alt: "Iraivi Events milestone wedding logo",
            href: "/60th-wedding-thirukkadaiyur",
            label: "Iraivi Events 60th wedding home",
          },
        }}
        footer={{
          tagline: t(footer.tagline),
          description: t(footer.description),
          note: t(footer.note),
          quickLinksHeading: t(footer.quickLinksHeading),
          contactHeading: t(footer.contactHeading),
          followHeading: t(footer.followHeading),
          servicesHeading: t(cross.footerHeading),
          services: cross.links.map((link) => ({ label: t(link.label), href: link.href })),
          quickLinks: items,
          backLink,
          legalLinks: [{ label: t(footer.legalPrivacy), href: "/privacy-policy" }],
          showHours: milestone.showHours,
          copyright: footer.copyright.replace("{year}", String(new Date().getFullYear())),
        }}
        floatingWhatsapp={{
          href: waHref,
          label: t(layoutContent.floatingWhatsappLabel),
          tooltip: t(layoutContent.floatingWhatsappTooltip),
        }}
        stickyBar={{
          callLabel: t(layoutContent.stickyBar.call),
          whatsappLabel: t(layoutContent.stickyBar.whatsapp),
        }}
      >
        {children}
      </SiteShell>
    </div>
  );
}
