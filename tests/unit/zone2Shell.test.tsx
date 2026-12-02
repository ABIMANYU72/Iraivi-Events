import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "@/components/layout/Footer";
import { StatsStrip } from "@/components/ui/StatsStrip";
import { MILESTONE_BASE } from "@/config/milestone";
import {
  backLinks,
  enquiryHref,
  getNavbarItems,
  getNavItems,
  isBlogEnabled,
} from "@/config/navigation";
import { gallery } from "@/content/milestone/gallery";
import { buildMetadata } from "@/lib/seo";
import { getManifestImage } from "@/lib/milestoneImages";
import { zoneHref } from "@/lib/zoneHref";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

describe("zoneHref()", () => {
  it("builds links inside the milestone zone", () => {
    expect(zoneHref("milestone", "/")).toBe(MILESTONE_BASE);
    expect(zoneHref("milestone", "")).toBe(MILESTONE_BASE);
    expect(zoneHref("milestone", "/services")).toBe(`${MILESTONE_BASE}/services`);
    expect(zoneHref("milestone", "services")).toBe(`${MILESTONE_BASE}/services`);
    expect(zoneHref("milestone", "/services#sathabhishekam")).toBe(
      `${MILESTONE_BASE}/services#sathabhishekam`,
    );
    expect(zoneHref("milestone", "#gallery")).toBe(`${MILESTONE_BASE}#gallery`);
    expect(zoneHref("milestone", "/ourworks?service=premium#gallery")).toBe(
      `${MILESTONE_BASE}/ourworks?service=premium#gallery`,
    );
  });

  it("leaves Zone 1 paths unprefixed", () => {
    expect(zoneHref("main", "/")).toBe("/");
    expect(zoneHref("main", "/services")).toBe("/services");
  });
});

describe("milestone navigation", () => {
  it("lists the seven footer links with the zone base path", () => {
    const items = getNavItems("milestone", { ENABLE_BLOG: true });
    expect(items.map((i) => i.label)).toEqual([
      "Home",
      "Services",
      "Celebrations",
      "About Us",
      "Blog",
      "FAQs",
      "Contact",
    ]);
    expect(items[0]?.href).toBe("/60th-wedding-thirukadaiyur");
    expect(items[6]?.href).toBe("/contactus?from=milestone");
  });

  it("orders the navbar Home, About, Services, Celebrations, Gallery, Testimonials, Contact, Blog, FAQs under the zone path", () => {
    const items = getNavbarItems("milestone", { ENABLE_BLOG: true });
    expect(items.map((i) => i.label)).toEqual([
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
    expect(items.map((i) => i.href)).toEqual([
      "/60th-wedding-thirukadaiyur",
      "/aboutus?from=milestone",
      "/60th-wedding-thirukadaiyur/services",
      "/60th-wedding-thirukadaiyur/ourworks",
      "/60th-wedding-thirukadaiyur/gallery",
      "/60th-wedding-thirukadaiyur/testimonials",
      "/contactus?from=milestone",
      "/60th-wedding-thirukadaiyur/blog",
      "/60th-wedding-thirukadaiyur/faqs",
    ]);
    expect(enquiryHref("milestone")).toBe("/contactus?from=milestone#enquiry");
  });

  it("hides Blog when the global flag is off", () => {
    expect(getNavItems("milestone", { ENABLE_BLOG: false }).some((i) => i.label === "Blog")).toBe(
      false,
    );
    expect(isBlogEnabled("milestone", { ENABLE_BLOG: false })).toBe(false);
    expect(isBlogEnabled("main", { ENABLE_BLOG: true })).toBe(true);
  });

  it("has a back link to Zone 1", () => {
    expect(backLinks.milestone).toEqual({ label: "Back to Iraivi Events", href: "/" });
  });

  it("keeps Zone 1 navigation unchanged", () => {
    expect(getNavItems("main", { ENABLE_BLOG: true })).toHaveLength(7);
    expect(getNavItems("main")[1]?.href).toBe("/services");
  });
});

describe("Footer", () => {
  const base = {
    headings: { company: "Company", services: "Services", resources: "Resources" },
    company: [{ label: "Home", href: "/60th-wedding-thirukadaiyur" }],
    services: [],
    resources: [],
    backToTopLabel: "Back to top",
  };

  it("shows social icons, the back link, legal link, custom copyright and no hours", () => {
    render(
      <Footer
        {...base}
        resources={[{ label: "Back to Iraivi Events", href: "/" }]}
        legalLinks={[{ label: "Privacy Policy", href: "/privacy-policy" }]}
        showHours={false}
        copyright="© 2026 Iraivi Events. All Rights Reserved."
      />,
    );
    expect(screen.getByRole("heading", { name: "Resources" })).toBeInTheDocument();
    for (const label of ["Facebook", "Instagram", "WhatsApp", "YouTube"]) {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute("href");
    }
    expect(screen.getByRole("link", { name: "Back to Iraivi Events" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy-policy",
    );
    expect(screen.getByText("© 2026 Iraivi Events. All Rights Reserved.")).toBeInTheDocument();
    expect(screen.queryByText(/9:00 AM/)).not.toBeInTheDocument();
    expect(
      screen.getByText(
        "159-A, Pattamangala Street, Next to TRENDS, Mayiladuthurai, Tamil Nadu, India",
      ),
    ).toBeInTheDocument();
  });

  it("puts the zone logo before the wordmark and shows no text under it", () => {
    render(
      <Footer
        {...base}
        zoneLogo={{
          src: "/images/logos/Milestone_Wedding_Logo.webp",
          alt: "Iraivi Events milestone wedding logo",
          href: "/60th-wedding-thirukadaiyur",
          label: "Iraivi Events 60th wedding home",
        }}
      />,
    );
    const brand = screen.getByRole("link", { name: "Iraivi Events 60th wedding home" });
    expect(brand).toHaveAttribute("href", "/60th-wedding-thirukadaiyur");
    expect(brand.querySelector("img")).toHaveAttribute(
      "alt",
      "Iraivi Events milestone wedding logo",
    );
    expect(brand).toHaveTextContent("Iraivi Events");
    expect(screen.queryByText(/start planning/i)).not.toBeInTheDocument();
    expect(screen.queryByText("Thirukadaiyur Wedding Planner")).not.toBeInTheDocument();
  });

  it("keeps the default copyright and hours when not overridden", () => {
    render(<Footer {...base} year={2026} />);
    expect(screen.getByText("© 2026 Iraivi Events")).toBeInTheDocument();
    expect(screen.getByText(/9:00 AM/)).toBeInTheDocument();
  });
});

describe("StatsStrip", () => {
  const stats = [{ value: "15+", label: "Years" }];
  it("renders stats when enabled", () => {
    render(<StatsStrip stats={stats} enabled />);
    // The figure counts up for sighted visitors (aria-hidden) and is always read out in full
    expect(screen.getAllByText("15+")).toHaveLength(2);
    expect(screen.getByText("Years")).toBeInTheDocument();
  });
  it("renders nothing when the flag is off or there are no stats", () => {
    const { container } = render(
      <>
        <StatsStrip stats={stats} enabled={false} />
        <StatsStrip stats={[]} enabled />
      </>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe("milestone content and assets", () => {
  it("defines 19 basic and 25 premium gallery entries with captions", () => {
    expect(gallery.filter((g) => g.level === "basic")).toHaveLength(19);
    expect(gallery.filter((g) => g.level === "premium")).toHaveLength(25);
    expect(gallery[0]?.caption.en).toBe("Pooja Arrangement");
    expect(gallery.find((g) => g.id === "premium-25")?.caption.en).toBe("Family Lunch");
  });

  it("reads dimensions from the manifest and returns undefined for missing files", () => {
    const cover = getManifestImage("cover.webp");
    expect(cover?.width).toBeGreaterThan(0);
    expect(cover?.src).toBe("/images/milestone/cover.webp");
    expect(getManifestImage("does-not-exist.webp")).toBeUndefined();
  });
});

describe("buildMetadata() absolute titles", () => {
  it("bypasses the template when absoluteTitle is given", () => {
    const meta = buildMetadata({ absoluteTitle: "Custom | Iraivi Events", path: "/x" });
    expect(meta.title).toEqual({ absolute: "Custom | Iraivi Events" });
    expect(meta.openGraph?.title).toBe("Custom | Iraivi Events");
  });
});
