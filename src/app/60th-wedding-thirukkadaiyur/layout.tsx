import type { ReactNode } from "react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { CtaBannerGate } from "@/components/layout/CtaBannerGate";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SiteShell } from "@/components/layout/SiteShell";
import { telHref, whatsappHref } from "@/config/contact";
import { getCrossZone } from "@/config/crossZone";
import { milestone } from "@/config/milestone";
import {
  backLinks,
  enquiryHref,
  contactHref,
  getNavbarItems,
  getFooterLinks,
} from "@/config/navigation";
import { layoutContent } from "@/content/main/layout";
import { milestoneLayout } from "@/content/milestone/layout";
import { sharedCta } from "@/content/milestone/shared-cta";
import { milestoneCeremonies } from "@/content/milestone/home";
import { zoneHref } from "@/lib/zoneHref";
import { t } from "@/lib/utils";

/** Zone 2 (Milestone Weddings). Same palette as Zone 1; only the chrome and content differ. */
export default function MilestoneLayout({ children }: { children: ReactNode }) {
  const footerLinks = getFooterLinks("milestone");
  const navbarItems = getNavbarItems("milestone");
  const footer = milestoneLayout.footer;
  const waHref = whatsappHref(milestone.whatsappMessage);
  const cross = getCrossZone("milestone");
  const backLink = backLinks.milestone;

  const zoneLogo = {
    src: "/images/logos/Milestone_Wedding_Logo.webp",
    alt: "Iraivi Events milestone wedding logo",
    href: "/60th-wedding-thirukkadaiyur",
    label: "Iraivi Events 60th wedding home",
  };

  return (
    <div data-zone="milestone">
      <SiteShell
        skipLinkLabel={t(layoutContent.skipLink)}
        announcementDismissLabel={t(layoutContent.dismissAnnouncement)}
        backToTopLabel={t(layoutContent.backToTop)}
        announcement={t(milestoneLayout.announcement)}
        navbar={{
          items: navbarItems,
          navLabel: t(layoutContent.navLabel),
          menuOpenLabel: t(layoutContent.menuOpen),
          menuCloseLabel: t(layoutContent.menuClose),
          callLabel: t(layoutContent.callButton),
          callHref: telHref,
          enquiryLabel: t(layoutContent.enquiryButton),
          enquiryHref: enquiryHref("milestone"),
          whatsappHref: waHref,
          zoneHeading: t(cross.footerHeading),
          zoneLinks: cross.links.map((link) => ({ label: t(link.label), href: link.href })),
          backLink,
          zoneLogo,
        }}
        cta={
          <CtaBannerGate hideOnPath={contactHref("milestone")}>
            <CtaBanner
              section={sharedCta.section}
              heading={t(sharedCta.heading)}
              text={t(sharedCta.text)}
              buttonLabel={t(sharedCta.button)}
              href={enquiryHref("milestone")}
              decoration={<LotusLine />}
            />
          </CtaBannerGate>
        }
        footer={{
          zoneLogo,
          headings: {
            company: t(layoutContent.footer.companyHeading),
            services: t(layoutContent.footer.servicesHeading),
            resources: t(layoutContent.footer.resourcesHeading),
          },
          company: footerLinks.company,
          resources: footerLinks.resources,
          backToTopLabel: t(layoutContent.footer.backToTop),
          services: [
            ...milestoneCeremonies.map((c) => ({
              label: t(c.title),
              href: zoneHref("milestone", `/services#${c.id}`),
            })),
            ...cross.links.map((link) => ({ label: t(link.label), href: link.href })),
          ],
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
