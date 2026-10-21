import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import type { ZoneLogo } from "@/components/ui/ZoneLogoMark";
import type { NavItem } from "@/config/navigation";
import { HeaderShell } from "./HeaderShell";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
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
  /** Zone cards at the bottom of the mobile menu, with their heading */
  zoneHeading?: string;
  zoneLinks?: NavItem[];
  /** Use the spinning two-faced coin as the logo mark (Zone 1 only) */
  coinLogo?: boolean;
  /** The zone's own static round logo, in the bar and the mobile menu header */
  zoneLogo?: ZoneLogo;
};

export function Navbar(props: NavbarProps) {
  const { items, navLabel, callLabel, callHref, whatsappLabel, whatsappHref } = props;
  return (
    <HeaderShell>
      <Logo coin={props.coinLogo} zoneLogo={props.zoneLogo} />
      <NavLinks items={items} label={navLabel} />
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
        zoneHeading={props.zoneHeading}
        zoneLinks={props.zoneLinks}
        zoneLogo={props.zoneLogo}
      />
    </HeaderShell>
  );
}
