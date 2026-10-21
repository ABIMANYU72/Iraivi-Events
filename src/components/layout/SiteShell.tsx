import type { ReactNode } from "react";
import { SkipLink } from "@/components/ui/SkipLink";
import { AnnouncementBar } from "./AnnouncementBar";
import { BackToTop } from "./BackToTop";
import { Footer, type FooterProps } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { MotionEnhancer } from "./MotionEnhancer";
import { PageFade } from "./PageFade";
import { Navbar, type NavbarProps } from "./Navbar";
import { StickyCallBar } from "./StickyCallBar";
import styles from "./SiteShell.module.css";

export type SiteShellProps = {
  children: ReactNode;
  skipLinkLabel: string;
  /** Text of the top bar; the bar is not rendered when this is empty */
  announcement?: string;
  /** Accessible name of the announcement bar close button */
  announcementDismissLabel?: string;
  backToTopLabel?: string;
  navbar: NavbarProps;
  /** The shared call-to-action banner, shown directly above the footer */
  cta?: ReactNode;
  footer: FooterProps;
  floatingWhatsapp: { href: string; label: string; tooltip?: string };
  stickyBar: { callLabel: string; whatsappLabel: string };
};

/** Zone-agnostic page chrome: skip link, header, main landmark, footer and conversion buttons. */
export function SiteShell({
  children,
  skipLinkLabel,
  announcement,
  announcementDismissLabel,
  backToTopLabel,
  navbar,
  cta,
  footer,
  floatingWhatsapp,
  stickyBar,
}: SiteShellProps) {
  return (
    <div className={styles.shell}>
      <SkipLink label={skipLinkLabel} />
      <AnnouncementBar text={announcement} dismissLabel={announcementDismissLabel} />
      <Navbar {...navbar} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <PageFade>{children}</PageFade>
      </main>
      {cta}
      <Footer {...footer} />
      <FloatingWhatsApp {...floatingWhatsapp} />
      {backToTopLabel ? <BackToTop label={backToTopLabel} /> : null}
      <MotionEnhancer />
      <StickyCallBar
        callLabel={stickyBar.callLabel}
        callHref={navbar.callHref}
        whatsappLabel={stickyBar.whatsappLabel}
        whatsappHref={navbar.whatsappHref}
      />
    </div>
  );
}
