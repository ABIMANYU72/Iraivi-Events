import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import type { NavItem } from "@/config/navigation";
import { MobileMenu } from "./MobileMenu";
import styles from "./Navbar.module.css";

export type NavbarProps = {
  items: NavItem[];
  navLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  callLabel: string;
  callHref: string;
  whatsappLabel: string;
  whatsappHref: string;
  /** "Back to Iraivi Events" and similar, shown beside the nav */
  backLink?: NavItem;
};

export function Navbar(props: NavbarProps) {
  const { items, navLabel, callLabel, callHref, whatsappLabel, whatsappHref } = props;
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Logo />
        <nav aria-label={navLabel} className={styles.desktopNav}>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.href}>
                <Link className={styles.link} href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {props.backLink ? (
          <Link className={styles.back} href={props.backLink.href}>
            {props.backLink.label}
          </Link>
        ) : null}
        <div className={styles.cta}>
          <Button href={callHref} variant="primary">
            {callLabel}
          </Button>
          <Button href={whatsappHref} variant="whatsapp">
            {whatsappLabel}
          </Button>
        </div>
        <MobileMenu
          items={items}
          openLabel={props.menuOpenLabel}
          closeLabel={props.menuCloseLabel}
          navLabel={navLabel}
          callLabel={callLabel}
          callHref={callHref}
          whatsappLabel={whatsappLabel}
          whatsappHref={whatsappHref}
          backLink={props.backLink}
        />
      </div>
    </header>
  );
}
