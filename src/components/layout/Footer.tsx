import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import type { ZoneLogo } from "@/components/ui/ZoneLogoMark";
import { TempleBorder } from "@/components/ui/ornaments/TempleBorder";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { contact, telHref } from "@/config/contact";
import { site } from "@/config/site";
import type { NavItem } from "@/config/navigation";
import { FooterWatermark } from "./FooterWatermark";
import styles from "./Footer.module.css";

export type FooterProps = {
  /** The spinning two-faced coin (Zone 1) as the large brand logo */
  coinLogo?: boolean;
  /** The zone's own static round logo (Zones 2 and 3) as the large brand logo */
  zoneLogo?: ZoneLogo;
  quickLinksHeading: string;
  contactHeading: string;
  /** Heading for the social column; when omitted, social links sit under the contact details */
  followHeading?: string;
  servicesHeading?: string;
  quickLinks: NavItem[];
  /** Optional services column (Zone 1). Hidden when empty or omitted. */
  services?: NavItem[];
  /** "Back to Iraivi Events" and similar */
  backLink?: NavItem;
  legalLinks?: NavItem[];
  showHours?: boolean;
  /** Overrides the default "© {year} {site name}" line */
  copyright?: string;
  year?: number;
};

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

export function Footer(props: FooterProps) {
  const year = props.year ?? new Date().getFullYear();
  const showServices = (props.services?.length ?? 0) > 0;
  const showHours = props.showHours ?? true;
  // Brand, quick links, contact, social and services: five columns on wide screens
  const hasFiveColumns = showServices && Boolean(props.followHeading) && contact.social.length > 0;
  return (
    <footer className={`${styles.footer} theme-on-primary`}>
      <TempleBorder />
      <FooterWatermark />
      <div className={`${styles.inner} ${hasFiveColumns ? styles.five : ""}`}>
        <div className={styles.brand}>
          <Logo tone="light" size="footer" coin={props.coinLogo} zoneLogo={props.zoneLogo} />
          {props.backLink ? (
            <Link href={props.backLink.href} className={styles.link}>
              {props.backLink.label}
            </Link>
          ) : null}
        </div>
        <nav aria-labelledby="footer-quick-links">
          <h2 id="footer-quick-links" className={styles.heading}>
            {props.quickLinksHeading}
          </h2>
          <ul className={styles.list}>
            {props.quickLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={styles.heading}>{props.contactHeading}</h2>
          <address className={styles.address}>
            <a className={styles.link} href={telHref}>
              {contact.phoneDisplay}
            </a>
            <a className={styles.link} href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            {contact.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            {showHours ? <span>{contact.hours}</span> : null}
          </address>
          {!props.followHeading ? <SocialLinks /> : null}
        </div>
        {props.followHeading && contact.social.length > 0 ? (
          <div>
            <h2 className={styles.heading}>{props.followHeading}</h2>
            <SocialLinks />
          </div>
        ) : null}
        {showServices ? (
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className={styles.heading}>
              {props.servicesHeading}
            </h2>
            <ul className={styles.list}>
              {props.services?.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
      <div className={styles.bottom}>
        <p className={styles.copyright}>{props.copyright ?? `© ${year} ${site.name}`}</p>
        {props.legalLinks && props.legalLinks.length > 0 ? (
          <ul className={styles.legal}>
            {props.legalLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </footer>
  );
}
