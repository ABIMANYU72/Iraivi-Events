import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import type { ZoneLogo } from "@/components/ui/ZoneLogoMark";
import type { NavItem } from "@/config/navigation";
import type { ZoneId } from "@/config/zones";
import { HeaderShell } from "./HeaderShell";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { ZoneSwitcher } from "./ZoneSwitcher";
import styles from "./Navbar.module.css";

export type NavbarProps = {
  items: NavItem[];
  /** The site this navbar belongs to; the shared Contact page's address does not say */
  zone?: ZoneId;
  navLabel: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  callLabel: string;
  callHref: string;
  /** Not shown in the navbar; the mobile sticky bar reads it */
  whatsappHref: string;
  /** Use the spinning two-faced coin as the logo mark (Zone 1 only) */
  coinLogo?: boolean;
  /** The zone's own static round logo, in the bar and the mobile menu header */
  zoneLogo?: ZoneLogo;
};

/**
 * The navbar, the same in every zone: the logo and the zone switcher, the links, then "Call us".
 * Below the breakpoint the links, the switcher (as "Switch site") and the button live in the menu.
 */
export function Navbar(props: NavbarProps) {
  const { items, navLabel, callLabel, callHref } = props;
  return (
    <HeaderShell>
      <div className={styles.brand}>
        <Logo coin={props.coinLogo} zoneLogo={props.zoneLogo} />
        <ZoneSwitcher zone={props.zone} />
      </div>
      <NavLinks items={items} label={navLabel} />
      <div className={styles.cta}>
        <Button href={callHref} variant="primary" data-cta="call" shineDelay={0}>
          {callLabel}
        </Button>
      </div>
      <MobileMenu
        zone={props.zone}
        items={items}
        openLabel={props.menuOpenLabel}
        closeLabel={props.menuCloseLabel}
        navLabel={navLabel}
        callLabel={callLabel}
        callHref={callHref}
        zoneLogo={props.zoneLogo}
      />
    </HeaderShell>
  );
}
