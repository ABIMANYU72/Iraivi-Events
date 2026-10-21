import type { ReactNode } from "react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { CtaBannerGate } from "@/components/layout/CtaBannerGate";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SiteShell } from "@/components/layout/SiteShell";
import { telHref, whatsappHref } from "@/config/contact";
import { getCrossZone } from "@/config/crossZone";
import {
  backLinks,
  enquiryHref,
  contactHref,
  getNavbarItems,
  getFooterLinks,
} from "@/config/navigation";
import { weddings } from "@/config/weddings";
import { layoutContent } from "@/content/main/layout";
import { weddingsLayout } from "@/content/weddings/layout";
import { sharedCta } from "@/content/weddings/shared-cta";
import { MILESTONE_BASE } from "@/config/milestone";
import { weddingStages } from "@/content/weddings/home";
import { zoneHref } from "@/lib/zoneHref";
import { t } from "@/lib/utils";

/** Zone 3 (Weddings): rose gold and deep teal tokens apply through data-zone="weddings". */
export default function WeddingsLayout({ children }: { children: ReactNode }) {
  const footerLinks = getFooterLinks("weddings");
  const navbarItems = getNavbarItems("weddings");
  const footer = weddingsLayout.footer;
  const waHref = whatsappHref(weddings.whatsappMessage);
  const cross = getCrossZone("weddings");
  const backLink = backLinks.weddings;

  const zoneLogo = {
    src: "/images/logos/Wedding_Logo.webp",
    alt: "Iraivi Events wedding logo",
    href: "/weddings",
    label: "Iraivi Events weddings home",
  };

  return (
    <div data-zone="weddings">
      <SiteShell
        skipLinkLabel={t(layoutContent.skipLink)}
        announcementDismissLabel={t(layoutContent.dismissAnnouncement)}
        backToTopLabel={t(layoutContent.backToTop)}
        announcement={t(weddingsLayout.announcement)}
        navbar={{
          items: navbarItems,
          navLabel: t(layoutContent.navLabel),
          menuOpenLabel: t(layoutContent.menuOpen),
          menuCloseLabel: t(layoutContent.menuClose),
          callLabel: t(layoutContent.callButton),
          callHref: telHref,
          enquiryLabel: t(layoutContent.enquiryButton),
          enquiryHref: enquiryHref("weddings"),
          whatsappHref: waHref,
          zoneHeading: t(cross.footerHeading),
          zoneLinks: cross.links.map((link) => ({ label: t(link.label), href: link.href })),
          backLink,
          zoneLogo,
        }}
        cta={
          <CtaBannerGate hideOnPath={contactHref("weddings")}>
            <CtaBanner
              section={sharedCta.section}
              heading={t(sharedCta.heading)}
              text={t(sharedCta.text)}
              buttonLabel={t(sharedCta.button)}
              href={enquiryHref("weddings")}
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
            ...weddingStages.map((stage) => ({
              label: t(stage.title),
              href: zoneHref("weddings", `/services#${stage.id}`),
            })),
            { label: t(layoutContent.footer.milestoneLink), href: MILESTONE_BASE },
          ],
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
