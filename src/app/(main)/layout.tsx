import type { ReactNode } from "react";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { CtaBannerGate } from "@/components/layout/CtaBannerGate";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SiteShell } from "@/components/layout/SiteShell";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { getCrossZone } from "@/config/crossZone";
import { enquiryHref, contactHref, getNavbarItems, getFooterLinks } from "@/config/navigation";
import { layoutContent } from "@/content/main/layout";
import { sharedCta } from "@/content/main/shared-cta";
import { t } from "@/lib/utils";

export default function MainLayout({ children }: { children: ReactNode }) {
  const footerLinks = getFooterLinks("main");
  const navbarItems = getNavbarItems("main");
  const waHref = whatsappHref(contact.whatsappDefaultMessage);
  const footer = layoutContent.footer;
  const cross = getCrossZone("main");

  return (
    <div data-zone="main">
      <SiteShell
        skipLinkLabel={t(layoutContent.skipLink)}
        announcementDismissLabel={t(layoutContent.dismissAnnouncement)}
        backToTopLabel={t(layoutContent.backToTop)}
        announcement={t(layoutContent.announcement)}
        navbar={{
          items: navbarItems,
          navLabel: t(layoutContent.navLabel),
          menuOpenLabel: t(layoutContent.menuOpen),
          menuCloseLabel: t(layoutContent.menuClose),
          callLabel: t(layoutContent.callButton),
          callHref: telHref,
          enquiryLabel: t(layoutContent.enquiryButton),
          enquiryHref: enquiryHref("main"),
          whatsappHref: waHref,
          zoneHeading: t(cross.footerHeading),
          zoneLinks: cross.links.map((link) => ({ label: t(link.label), href: link.href })),
          coinLogo: true,
        }}
        cta={
          <CtaBannerGate hideOnPath={contactHref("main")}>
            <CtaBanner
              section={sharedCta.section}
              heading={t(sharedCta.heading)}
              text={t(sharedCta.text)}
              buttonLabel={t(sharedCta.button)}
              href={enquiryHref("main")}
              decoration={<LotusLine />}
            />
          </CtaBannerGate>
        }
        footer={{
          coinLogo: true,
          headings: {
            company: t(layoutContent.footer.companyHeading),
            services: t(layoutContent.footer.servicesHeading),
            resources: t(layoutContent.footer.resourcesHeading),
          },
          company: footerLinks.company,
          resources: footerLinks.resources,
          backToTopLabel: t(layoutContent.footer.backToTop),
          services: cross.links.map((link) => ({ label: t(link.label), href: link.href })),
          legalLinks: [{ label: t(footer.legalPrivacy), href: "/privacy-policy" }],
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
