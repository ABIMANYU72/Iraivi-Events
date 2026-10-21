import { Button } from "@/components/ui/Button";
import { GoldButton } from "@/components/ui/GoldButton";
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
  /** "Send an Enquiry": the zone's Contact page, at the form */
  enquiryLabel: string;
  enquiryHref: string;
  /** Not shown in the navbar; the mobile sticky bar reads it */
  whatsappHref: string;
  /** "Back to Iraivi Events": a golden button before "Call us" (Zones 2 and 3) */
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
  const { items, navLabel, callLabel, callHref, enquiryLabel, enquiryHref, backLink } = props;
  return (
    <HeaderShell wide={Boolean(backLink)}>
      <Logo coin={props.coinLogo} zoneLogo={props.zoneLogo} />
      <NavLinks items={items} label={navLabel} />
      <div className={styles.cta}>
        {backLink ? <GoldButton label={backLink.label} href={backLink.href} /> : null}
        <Button href={callHref} variant="primary" data-cta="call">
          {callLabel}
        </Button>
        <Button href={enquiryHref} variant="secondary" data-cta="send-enquiry">
          {enquiryLabel}
        </Button>
      </div>
      <MobileMenu
        items={items}
        openLabel={props.menuOpenLabel}
        closeLabel={props.menuCloseLabel}
        navLabel={navLabel}
        callLabel={callLabel}
        callHref={callHref}
        enquiryLabel={enquiryLabel}
        enquiryHref={enquiryHref}
        backLink={backLink}
        zoneHeading={props.zoneHeading}
        zoneLinks={props.zoneLinks}
        zoneLogo={props.zoneLogo}
      />
    </HeaderShell>
  );
}
