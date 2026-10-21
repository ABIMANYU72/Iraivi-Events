import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { telHref, whatsappHref } from "@/config/contact";
import { getCrossZone } from "@/config/crossZone";
import { backLinks, getNavItems } from "@/config/navigation";
import { weddings } from "@/config/weddings";
import { layoutContent } from "@/content/main/layout";
import { weddingsLayout } from "@/content/weddings/layout";
import { t } from "@/lib/utils";

/** Zone 3 (Weddings): rose gold and deep teal tokens apply through data-zone="weddings". */
export default function WeddingsLayout({ children }: { children: ReactNode }) {
  const items = getNavItems("weddings");
  const footer = weddingsLayout.footer;
  const waHref = whatsappHref(weddings.whatsappMessage);
  const cross = getCrossZone("weddings");
  const backLink = backLinks.weddings;

  return (
    <div data-zone="weddings">
      <SiteShell
        skipLinkLabel={t(layoutContent.skipLink)}
        announcementDismissLabel={t(layoutContent.dismissAnnouncement)}
        backToTopLabel={t(layoutContent.backToTop)}
        announcement={t(weddingsLayout.announcement)}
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
            src: "/images/logos/Wedding_Logo.webp",
            alt: "Iraivi Events wedding logo",
            href: "/weddings",
            label: "Iraivi Events weddings home",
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
          showHours: weddings.showHours,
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
