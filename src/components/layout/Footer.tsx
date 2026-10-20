import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { TempleBorder } from "@/components/ui/ornaments/TempleBorder";
import { contact, telHref } from "@/config/contact";
import { site } from "@/config/site";
import type { NavItem } from "@/config/navigation";
import styles from "./Footer.module.css";

export type FooterProps = {
  tagline: string;
  note: string;
  quickLinksHeading: string;
  contactHeading: string;
  servicesHeading: string;
  quickLinks: NavItem[];
  services: NavItem[];
  year?: number;
};

export function Footer(props: FooterProps) {
  const year = props.year ?? new Date().getFullYear();
  return (
    <footer className={`${styles.footer} theme-on-primary`}>
      <TempleBorder />
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo tone="light" />
          <p className={styles.tagline}>{props.tagline}</p>
          <p className={styles.note}>{props.note}</p>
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
            <span>{contact.hours}</span>
          </address>
          {contact.social.length > 0 ? (
            <ul className={styles.list}>
              {contact.social.map((item) => (
                <li key={item.href}>
                  <a
                    className={styles.link}
                    href={item.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className={styles.heading}>
            {props.servicesHeading}
          </h2>
          <ul className={styles.list}>
            {props.services.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className={styles.copyright}>
        © {year} {site.name}
      </p>
    </footer>
  );
}
