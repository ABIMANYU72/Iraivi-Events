import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { crossZone, getCrossZone, type CrossZoneKey } from "@/config/crossZone";
import { t } from "@/lib/utils";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const zones: CrossZoneKey[] = ["main", "milestone", "weddings"];

describe("crossZone config", () => {
  it("has an entry with at least one footer link for every zone", () => {
    for (const zone of zones) {
      expect(getCrossZone(zone).links.length, zone).toBeGreaterThan(0);
    }
  });

  it("never links a zone to itself", () => {
    expect(crossZone.milestone.links.map((l) => l.href)).toEqual(["/weddings"]);
    expect(crossZone.weddings.links.map((l) => l.href)).toEqual(["/60th-wedding-thirukkadaiyur"]);
    expect(crossZone.main.links.map((l) => l.href)).toEqual([
      "/60th-wedding-thirukkadaiyur",
      "/weddings",
    ]);
  });

  it("has the specified About blocks for Zone 2 and Zone 3", () => {
    const milestone = crossZone.milestone.aboutBlock!;
    expect(t(milestone.heading)).toBe("Looking for general event planning or weddings?");
    expect(t(milestone.buttonLabel)).toBe("Visit Iraivi Events");
    expect(milestone.href).toBe("/");

    const weddings = crossZone.weddings.aboutBlock!;
    expect(t(weddings.heading)).toBe("Planning a 60th, 70th or 80th wedding ceremony?");
    expect(t(weddings.text!)).toBe(
      "Our Milestone Weddings service is designed for these ceremonies at Thirukkadaiyur.",
    );
    expect(t(weddings.buttonLabel)).toBe("Visit Milestone Weddings");
    expect(weddings.href).toBe("/60th-wedding-thirukkadaiyur");
  });
});

describe("the footer shows the configured column without zone-specific logic", () => {
  const base = {
    tagline: "Tagline",
    note: "Note",
    quickLinksHeading: "Quick Links",
    contactHeading: "Contact Us",
    quickLinks: [{ label: "Home", href: "/" }],
  };

  it.each(zones)("renders the %s column from config", (zone) => {
    const cross = getCrossZone(zone);
    render(
      <Footer
        {...base}
        servicesHeading={t(cross.footerHeading)}
        services={cross.links.map((l) => ({ label: t(l.label), href: l.href }))}
      />,
    );
    expect(screen.getByRole("heading", { name: t(cross.footerHeading) })).toBeInTheDocument();
    for (const link of cross.links) {
      expect(screen.getByRole("link", { name: t(link.label) })).toHaveAttribute("href", link.href);
    }
  });
});

describe("OtherServicesBlock", () => {
  it("renders a heading and button without text", () => {
    render(<OtherServicesBlock heading="Looking for more?" buttonLabel="Go" href="/" />);
    expect(screen.getByRole("heading", { name: "Looking for more?" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go" })).toHaveAttribute("href", "/");
  });
});
