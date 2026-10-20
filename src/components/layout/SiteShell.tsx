import type { ReactNode } from "react";
import { SkipLink } from "@/components/ui/SkipLink";
import { AnnouncementBar } from "./AnnouncementBar";
import { Footer, type FooterProps } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Navbar, type NavbarProps } from "./Navbar";
import { StickyCallBar } from "./StickyCallBar";
import styles from "./SiteShell.module.css";

export type SiteShellProps = {
  children: ReactNode;
  skipLinkLabel: string;
  /** Text of the top bar; the bar is not rendered when this is empty */
  announcement?: string;
  navbar: NavbarProps;
  footer: FooterProps;
  floatingWhatsapp: { href: string; label: string };
  stickyBar: { callLabel: string; whatsappLabel: string };
};

/** Zone-agnostic page chrome: skip link, header, main landmark, footer and conversion buttons. */
export function SiteShell({
  children,
  skipLinkLabel,
  announcement,
  navbar,
  footer,
  floatingWhatsapp,
  stickyBar,
}: SiteShellProps) {
  return (
    <div className={styles.shell}>
      <SkipLink label={skipLinkLabel} />
      <AnnouncementBar text={announcement} />
      <Navbar {...navbar} />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        {children}
      </main>
      <Footer {...footer} />
      <FloatingWhatsApp {...floatingWhatsapp} />
      <StickyCallBar
        callLabel={stickyBar.callLabel}
        callHref={navbar.callHref}
        whatsappLabel={stickyBar.whatsappLabel}
        whatsappHref={navbar.whatsappHref}
      />
    </div>
  );
}
