import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { CtaBannerGate } from "@/components/layout/CtaBannerGate";
import { GoldButton } from "@/components/ui/GoldButton";
import { contactHref, enquiryHref } from "@/config/navigation";
import { sharedCta as z1 } from "@/content/main/shared-cta";
import { sharedCta as z2 } from "@/content/milestone/shared-cta";
import { sharedCta as z3 } from "@/content/weddings/shared-cta";
import { t } from "@/lib/utils";

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

beforeEach(() => {
  pathname = "/";
});

const zones = [
  ["main", z1, "z1.shared.cta"],
  ["milestone", z2, "z2.shared.cta"],
  ["weddings", z3, "z3.shared.cta"],
] as const;

describe("shared CTA copy", () => {
  it("has the agreed wording and ids for every zone", () => {
    expect(t(z1.heading)).toBe("Got a question? Let's talk about your celebration.");
    expect(t(z1.text)).toBe("Tell us what you have in mind and we will guide you. No obligation.");
    expect(t(z2.heading)).toBe("Planning your parents' ceremony? Ask us anything.");
    expect(t(z2.text)).toBe(
      "Share your date, guests and traditions, and we will send a personalised plan.",
    );
    expect(t(z3.heading)).toBe("Dreaming of your wedding day? Ask us anything.");
    expect(t(z3.text)).toBe("A rough idea is enough. We will help you with the rest.");
    for (const [, cta, id] of zones) {
      expect(cta.section).toBe(id);
      expect(t(cta.button)).toBe("Book a Free Enquiry Call");
    }
  });
});

describe("CtaBanner", () => {
  it.each(zones)("%s: heading, line and one button to the zone's Contact form", (zone, cta, id) => {
    const { container } = render(
      <CtaBanner
        section={cta.section}
        heading={t(cta.heading)}
        text={t(cta.text)}
        buttonLabel={t(cta.button)}
        href={enquiryHref(zone)}
      />,
    );
    expect(container.querySelector(`[data-section="${id}"]`)).not.toBeNull();
    expect(screen.getByRole("heading", { level: 2, name: t(cta.heading) })).toBeInTheDocument();
    expect(screen.getByText(t(cta.text))).toBeInTheDocument();
    const button = screen.getByRole("link", { name: "Book a Free Enquiry Call" });
    expect(button).toHaveAttribute("href", enquiryHref(zone));
    expect(button).toHaveAttribute("data-cta", "book-call");
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(container.querySelector("form")).toBeNull();
  });

  it("links to each zone's own Contact page", () => {
    expect(enquiryHref("main")).toBe("/contactus#enquiry");
    expect(enquiryHref("milestone")).toBe("/60th-wedding-thirukkadaiyur/contactus#enquiry");
    expect(enquiryHref("weddings")).toBe("/weddings/contactus#enquiry");
  });

  it("shows the decoration passed to it, hidden from assistive technology", () => {
    const { container } = render(
      <CtaBanner
        section="z1.shared.cta"
        heading="H"
        text="T"
        buttonLabel="B"
        href="/contactus#enquiry"
        decoration={<svg data-testid="art" />}
      />,
    );
    expect(screen.getByTestId("art").closest('[aria-hidden="true"]')).not.toBeNull();
    expect(container.querySelector("section")).toHaveAttribute(
      "aria-labelledby",
      "shared-cta-heading",
    );
  });
});

describe("CtaBannerGate", () => {
  it.each(zones)("%s: hidden on the Contact page, shown on other pages", (zone) => {
    const contact = contactHref(zone);
    pathname = contact;
    const { rerender } = render(
      <CtaBannerGate hideOnPath={contact}>
        <p>banner</p>
      </CtaBannerGate>,
    );
    expect(screen.queryByText("banner")).not.toBeInTheDocument();

    pathname = `${contact}/`;
    rerender(
      <CtaBannerGate hideOnPath={contact}>
        <p>banner</p>
      </CtaBannerGate>,
    );
    expect(screen.queryByText("banner")).not.toBeInTheDocument();

    pathname = zone === "main" ? "/services" : `${contact.replace("/contactus", "")}/services`;
    rerender(
      <CtaBannerGate hideOnPath={contact}>
        <p>banner</p>
      </CtaBannerGate>,
    );
    expect(screen.getByText("banner")).toBeInTheDocument();
  });
});

describe("GoldButton", () => {
  it("is a link with the zone's label, a left arrow and a tracking attribute", () => {
    const { container } = render(<GoldButton label="Back to Iraivi Events" href="/" />);
    const link = screen.getByRole("link", { name: "Back to Iraivi Events" });
    expect(link).toHaveAttribute("href", "/");
    expect(link).toHaveAttribute("data-cta", "back-to-site");
    expect(container.querySelectorAll("svg")).toHaveLength(1);
  });
});
