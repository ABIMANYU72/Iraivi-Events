import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar, type NavbarProps } from "@/components/layout/Navbar";
import { backLinks, enquiryHref, getNavbarItems } from "@/config/navigation";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

function props(zone: "main" | "milestone" | "weddings", enableBlog = true): NavbarProps {
  return {
    items: getNavbarItems(zone, { ENABLE_BLOG: enableBlog }),
    navLabel: "Main navigation",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
    callLabel: "Call us",
    callHref: "tel:+919962840408",
    enquiryLabel: "Send an Enquiry",
    enquiryHref: enquiryHref(zone),
    whatsappHref: "https://wa.me/919962840408",
    backLink: zone === "main" ? undefined : backLinks[zone],
  };
}

function renderNavbar(zone: "main" | "milestone" | "weddings", enableBlog = true) {
  return render(<Navbar {...props(zone, enableBlog)} />);
}

describe("Navbar", () => {
  it("orders the links Home, About, Services, Projects, Gallery, Blog, FAQs", () => {
    renderNavbar("main");
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const links = within(nav).getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual([
      "Home",
      "About",
      "Services",
      "Projects",
      "Gallery",
      "Blog",
      "FAQs",
    ]);
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/",
      "/aboutus",
      "/services",
      "/ourworks",
      "/gallery",
      "/blog",
      "/faqs",
    ]);
  });

  it("has no Contact link and no WhatsApp button", () => {
    renderNavbar("main");
    expect(screen.queryByRole("link", { name: "Contact" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "WhatsApp" })).not.toBeInTheDocument();
  });

  it("hides the Blog link when ENABLE_BLOG is false", () => {
    renderNavbar("main", false);
    expect(screen.queryByRole("link", { name: "Blog" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("href", "/services");
  });

  it("has the Call us and Send an Enquiry buttons, in that order", () => {
    renderNavbar("main");
    const call = screen.getByRole("link", { name: "Call us" });
    const enquiry = screen.getByRole("link", { name: "Send an Enquiry" });
    expect(call).toHaveAttribute("href", "tel:+919962840408");
    expect(enquiry).toHaveAttribute("href", "/contactus#enquiry");
    expect(enquiry).toHaveAttribute("data-cta", "send-enquiry");
    expect(call.compareDocumentPosition(enquiry) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("Zone 1 has no golden Back button", () => {
    renderNavbar("main");
    expect(screen.queryByRole("link", { name: /Back to Iraivi Events/ })).not.toBeInTheDocument();
  });

  it.each([
    ["milestone", "/60th-wedding-thirukkadaiyur"],
    ["weddings", "/weddings"],
  ] as const)("%s uses zone-aware links and adds the golden Back button first", (zone, base) => {
    renderNavbar(zone);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(
      within(nav)
        .getAllByRole("link")
        .map((l) => l.getAttribute("href")),
    ).toEqual([
      base,
      `${base}/aboutus`,
      `${base}/services`,
      `${base}/ourworks`,
      `${base}/gallery`,
      `${base}/blog`,
      `${base}/faqs`,
    ]);
    const back = screen.getByRole("link", { name: "Back to Iraivi Events" });
    const call = screen.getByRole("link", { name: "Call us" });
    expect(back).toHaveAttribute("href", "/");
    expect(back.compareDocumentPosition(call) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole("link", { name: "Send an Enquiry" })).toHaveAttribute(
      "href",
      `${base}/contactus#enquiry`,
    );
  });
});
