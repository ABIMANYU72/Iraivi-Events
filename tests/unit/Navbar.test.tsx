import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "@/components/layout/Navbar";
import { getNavItems } from "@/config/navigation";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

function renderNavbar(enableBlog: boolean) {
  return render(
    <Navbar
      items={getNavItems("main", { ENABLE_BLOG: enableBlog })}
      navLabel="Main navigation"
      menuOpenLabel="Open menu"
      menuCloseLabel="Close menu"
      callLabel="Call us"
      callHref="tel:+919962840408"
      whatsappLabel="WhatsApp"
      whatsappHref="https://wa.me/919962840408"
    />,
  );
}

describe("Navbar", () => {
  it("shows all seven links including Blog when the flag is on", () => {
    renderNavbar(true);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const links = within(nav).getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual([
      "Home",
      "Services",
      "Our Works",
      "About Us",
      "Blog",
      "FAQs",
      "Contact",
    ]);
  });

  it("hides the Blog link when ENABLE_BLOG is false", () => {
    renderNavbar(false);
    expect(screen.queryByRole("link", { name: "Blog" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute("href", "/services");
  });

  it("has correct tel and WhatsApp links", () => {
    renderNavbar(true);
    expect(screen.getByRole("link", { name: "Call us" })).toHaveAttribute(
      "href",
      "tel:+919962840408",
    );
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/919962840408",
    );
  });
});
