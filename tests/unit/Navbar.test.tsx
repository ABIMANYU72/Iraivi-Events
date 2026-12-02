import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar, type NavbarProps } from "@/components/layout/Navbar";
import { getNavbarItems } from "@/config/navigation";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

function props(zone: "main" | "milestone" | "weddings", enableBlog = true): NavbarProps {
  return {
    items: getNavbarItems(zone, { ENABLE_BLOG: enableBlog }),
    navLabel: "Main navigation",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    callLabel: "Call us",
    callHref: "tel:+919962840408",
    whatsappHref: "https://wa.me/919962840408",
  };
}

function renderNavbar(zone: "main" | "milestone" | "weddings", enableBlog = true) {
  return render(<Navbar {...props(zone, enableBlog)} />);
}

describe("Navbar", () => {
  it("orders the links Home, About, Services, Celebrations, Gallery, Testimonials, Contact, Blog, FAQs", () => {
    renderNavbar("main");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const links = within(nav).getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual([
      "Home",
      "About",
      "Services",
      "Celebrations",
      "Gallery",
      "Testimonials",
      "Contact",
      "Blog",
      "FAQs",
    ]);
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/",
      "/aboutus",
      "/services",
      "/ourworks",
      "/gallery",
      "/testimonials",
      "/contactus",
      "/blog",
      "/faqs",
    ]);
  });

  it("has a Contact link and no WhatsApp button", () => {
    renderNavbar("main");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contactus");
    expect(screen.queryByRole("link", { name: "WhatsApp" })).not.toBeInTheDocument();
  });

  it("hides the Blog link when ENABLE_BLOG is false", () => {
    renderNavbar("main", false);
    expect(screen.queryByRole("link", { name: "Blog" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("href", "/services");
  });

  it("has only the Call us button on the right, and no Send an Enquiry button", () => {
    renderNavbar("main");
    const call = screen.getByRole("link", { name: "Call us" });
    expect(call).toHaveAttribute("href", "tel:+919962840408");
    expect(call).toHaveAttribute("data-cta", "call");
    expect(screen.queryByRole("link", { name: "Send an Enquiry" })).not.toBeInTheDocument();
  });

  it("has no golden Back button in any zone: the zone switcher replaces it", () => {
    for (const zone of ["main", "milestone", "weddings"] as const) {
      const { unmount } = renderNavbar(zone);
      expect(screen.queryByRole("link", { name: /Back to Iraivi Events/ })).not.toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Switch between Iraivi Events services" }),
      ).toBeInTheDocument();
      unmount();
    }
  });

  it.each([
    ["milestone", "/60th-wedding-thirukadaiyur"],
    ["weddings", "/weddings"],
  ] as const)("%s uses zone-aware links", (zone, base) => {
    renderNavbar(zone);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(
      within(nav)
        .getAllByRole("link")
        .map((l) => l.getAttribute("href")),
    ).toEqual([
      base,
      base ? `/aboutus?from=${base === "/weddings" ? "weddings" : "milestone"}` : "/aboutus",
      `${base}/services`,
      `${base}/ourworks`,
      `${base}/gallery`,
      `${base}/testimonials`,
      `/contactus?from=${base === "/weddings" ? "weddings" : "milestone"}`,
      `${base}/blog`,
      `${base}/faqs`,
    ]);
    expect(screen.queryByRole("link", { name: "Send an Enquiry" })).not.toBeInTheDocument();
  });
});
