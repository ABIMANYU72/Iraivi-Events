import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import type { ZoneLogo } from "@/components/ui/ZoneLogoMark";
import { TempleBorder } from "@/components/ui/ornaments/TempleBorder";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { contact, telHref } from "@/config/contact";
import { site } from "@/config/site";
import type { NavItem } from "@/config/navigation";
import { FooterBackToTop } from "./FooterBackToTop";
import styles from "./Footer.module.css";

export type FooterProps = {
  /** The spinning two-faced coin (Zone 1) as the large brand logo */
  coinLogo?: boolean;
  /** The zone's own static round logo (Zones 2 and 3) as the large brand logo */
  zoneLogo?: ZoneLogo;
  /** Column headings; they are shown in capitals */
  headings: { company: string; services: string; resources: string };
  company: NavItem[];
  services: NavItem[];
  /** Blog, FAQs and (Zones 2 and 3) the way back to Iraivi Events; the social icons sit under it */
  resources: NavItem[];
  backToTopLabel: string;
  legalLinks?: NavItem[];
  showHours?: boolean;
  /** Overrides the default "© {year} {site name}" line */
  copyright?: string;
  year?: number;
};

type LinkColumnProps = { heading: string; links: NavItem[]; children?: React.ReactNode };

function LinkColumn({ heading, links, children }: LinkColumnProps) {
  if (links.length === 0 && !children) return null;
  return (
    <nav aria-label={heading}>
      <h2 className={styles.heading}>{heading}</h2>
      <ul className={styles.list}>
        {links.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <Link href={item.href} className={styles.link}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      {children}
    </nav>
  );
}

function SocialLinks() {
  if (contact.social.length === 0) return null;
  return (
    <ul className={styles.socials}>
      {contact.social.map((item) => (
        <li key={item.href}>
          <a
            className={styles.social}
            href={item.href}
            rel="noopener noreferrer"
            target="_blank"
            aria-label={item.label}
          >
            <SocialIcon label={item.label} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Shared footer of every zone: logo, wordmark and contact lines on the left; COMPANY, SERVICES and
 * RESOURCES (with the social icons) to the right; a gold hairline, the copyright, Privacy Policy and
 * a Back to top pill; and a large faint wordmark cropped by the bottom edge. The zone passes its
 * own links, services and logo.
 */
export function Footer(props: FooterProps) {
  const year = props.year ?? new Date().getFullYear();
  const showHours = props.showHours ?? true;
  return (
    <footer className={`${styles.footer} theme-on-primary`}>
      <TempleBorder />
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Logo tone="light" size="footer" coin={props.coinLogo} zoneLogo={props.zoneLogo} />
            <address className={styles.contact}>
              <a className={styles.contactLine} href={`mailto:${contact.email}`}>
                <Mail aria-hidden="true" size={18} className={styles.icon} />
                {contact.email}
              </a>
              <a className={styles.contactLine} href={telHref}>
                <Phone aria-hidden="true" size={18} className={styles.icon} />
                {contact.phoneDisplay}
              </a>
              <p className={styles.contactLine}>
                <MapPin aria-hidden="true" size={18} className={styles.icon} />
                <span>{contact.addressLines.join(", ")}</span>
              </p>
              {showHours ? (
                <p className={styles.contactLine}>
                  <Clock aria-hidden="true" size={18} className={styles.icon} />
                  <span>{contact.hours}</span>
                </p>
              ) : null}
            </address>
          </div>
          <LinkColumn heading={props.headings.company} links={props.company} />
          <LinkColumn heading={props.headings.services} links={props.services} />
          <LinkColumn heading={props.headings.resources} links={props.resources}>
            <SocialLinks />
          </LinkColumn>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>{props.copyright ?? `© ${year} ${site.name}`}</p>
          <div className={styles.legal}>
            {props.legalLinks?.map((item) => (
              <Link key={item.href} href={item.href} className={styles.link}>
                {item.label}
              </Link>
            ))}
            <FooterBackToTop label={props.backToTopLabel} />
          </div>
        </div>
      </div>
      {/* The wordmark is drawn from an attribute (CSS content), so it is decoration, not page text */}
      <div className={styles.mark} aria-hidden="true" data-text={site.name.toUpperCase()} />
    </footer>
  );
}
