import { features } from "./features";

export type NavItem = { label: string; href: string };
export type Zone = "main";

const navigation: Record<Zone, NavItem[]> = {
  main: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Our Works", href: "/ourworks" },
    { label: "About Us", href: "/aboutus" },
    { label: "Blog", href: "/blog" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contactus" },
  ],
};

/** Blog link is hidden when ENABLE_BLOG is false. Flags are injectable for tests. */
export function getNavItems(
  zone: Zone = "main",
  flags: { ENABLE_BLOG: boolean } = features,
): NavItem[] {
  return navigation[zone].filter((item) => item.href !== "/blog" || flags.ENABLE_BLOG);
}
