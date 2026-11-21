import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { getFooterLinks, type Zone } from "@/config/navigation";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const on = { ENABLE_BLOG: true, ENABLE_GALLERY: true, ENABLE_TESTIMONIALS: true };

const BASES: Record<Zone, string> = {
  main: "",
  milestone: "/60th-wedding-thirukadaiyur",
  weddings: "/weddings",
};

describe("footer link lists", () => {
  it.each(["main", "milestone", "weddings"] as const)(
    "%s: COMPANY is Home, About, Contact, Celebrations, Gallery, Testimonials with zone-aware hrefs",
    (zone) => {
      const base = BASES[zone];
      const { company } = getFooterLinks(zone, on);
      expect(company.map((item) => item.label)).toEqual([
        "Home",
        "About",
        "Contact",
        "Celebrations",
        "Gallery",
        "Testimonials",
      ]);
      expect(company.map((item) => item.href)).toEqual([
        base || "/",
        `${base}/aboutus`,
        `${base}/contactus`,
        `${base}/ourworks`,
        `${base}/gallery`,
        `${base}/testimonials`,
      ]);
    },
  );

  it.each(["main", "milestone", "weddings"] as const)(
    "%s: RESOURCES has Blog, FAQs and Free Enquiry (and the way back in Zones 2 and 3)",
    (zone) => {
      const base = BASES[zone];
      const { resources } = getFooterLinks(zone, on);
      const labels = resources.map((item) => item.label);
      expect(labels.slice(0, 3)).toEqual(["Blog", "FAQs", "Free Enquiry"]);
      expect(resources[2]?.href).toBe(`${base}/contactus#enquiry`);
      if (zone === "main") {
        expect(labels).toEqual(["Blog", "FAQs", "Free Enquiry"]);
      } else {
        expect(labels[3]).toBe("Back to Iraivi Events");
        expect(resources[3]?.href).toBe("/");
      }
    },
  );

  it("hides Blog, Gallery and Testimonials with their flags", () => {
    const off = getFooterLinks("main", {
      ENABLE_BLOG: false,
      ENABLE_GALLERY: false,
      ENABLE_TESTIMONIALS: false,
    });
    expect(off.company.map((item) => item.label)).toEqual([
      "Home",
      "About",
      "Contact",
      "Celebrations",
    ]);
    expect(off.resources.map((item) => item.label)).toEqual(["FAQs", "Free Enquiry"]);
    const galleryOnly = getFooterLinks("weddings", { ...on, ENABLE_TESTIMONIALS: false });
    expect(galleryOnly.company.map((item) => item.label)).toContain("Gallery");
    expect(galleryOnly.company.map((item) => item.label)).not.toContain("Testimonials");
  });

  it("the zone's own Blog switch also hides Blog in Zone 2", async () => {
    vi.resetModules();
    vi.doMock("@/config/milestone", async (original) => {
      const real = await original<typeof import("@/config/milestone")>();
      return { ...real, milestone: { ...real.milestone, ENABLE_BLOG: false } };
    });
    const nav = await import("@/config/navigation");
    expect(nav.getFooterLinks("milestone", on).resources.map((i) => i.label)).not.toContain("Blog");
    vi.doUnmock("@/config/milestone");
    vi.resetModules();
  });
});

describe("Footer renders the lists it is given", () => {
  it("shows the COMPANY order and the Free Enquiry link", () => {
    const links = getFooterLinks("weddings", on);
    render(
      <Footer
        headings={{ company: "Company", services: "Services", resources: "Resources" }}
        company={links.company}
        services={[]}
        resources={links.resources}
        backToTopLabel="Back to top"
      />,
    );
    const company = screen.getByRole("navigation", { name: "Company" });
    expect(Array.from(company.querySelectorAll("a")).map((a) => a.textContent)).toEqual([
      "Home",
      "About",
      "Contact",
      "Celebrations",
      "Gallery",
      "Testimonials",
    ]);
    expect(screen.getByRole("link", { name: "Free Enquiry" })).toHaveAttribute(
      "href",
      "/weddings/contactus#enquiry",
    );
  });
});
