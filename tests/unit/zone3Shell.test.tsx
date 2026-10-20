import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { ArchFallback } from "@/components/ui/ornaments/ArchFrame";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
import { WEDDINGS_BASE, weddings } from "@/config/weddings";
import { backLinks, getNavItems, isBlogEnabled } from "@/config/navigation";
import { media } from "@/content/media";
import { weddingsGallery } from "@/content/weddings/gallery";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import {
  getConsentedWeddingsTestimonials,
  weddingsTestimonials,
} from "@/content/weddings/testimonials";
import { requestEnquiryPrefill } from "@/lib/enquiryPrefill";
import { buildEnquiryEmail } from "@/lib/mailer";
import { collectFieldErrors, enquirySchema } from "@/lib/validators";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";

vi.mock("next/navigation", () => ({ usePathname: () => "/weddings" }));

describe("weddings config and navigation", () => {
  it("has the specified values", () => {
    expect(WEDDINGS_BASE).toBe("/weddings");
    expect(weddings.brandLine).toBe("Weddings by Iraivi Events");
    expect(weddings.showHours).toBe(false);
    expect(weddings.pricing).toEqual({
      display: "on-request",
      onRequestText: "Quote shared after we understand your plans",
    });
    expect(weddings.ENABLE_REVIEW_SCHEMA).toBe(false);
    expect(weddings.whatsappMessage).toBe(
      "Hello Iraivi Events, I would like to know about wedding planning.",
    );
  });

  it("builds zone links", () => {
    expect(zoneHref("weddings", "/")).toBe("/weddings");
    expect(zoneHref("weddings", "/services#engagement")).toBe("/weddings/services#engagement");
  });

  it("lists the seven nav items under /weddings and a back link", () => {
    const items = getNavItems("weddings", { ENABLE_BLOG: true });
    expect(items.map((i) => i.href)).toEqual([
      "/weddings",
      "/weddings/services",
      "/weddings/ourworks",
      "/weddings/aboutus",
      "/weddings/blog",
      "/weddings/faqs",
      "/weddings/contactus",
    ]);
    expect(backLinks.weddings).toEqual({ label: "Back to Iraivi Events", href: "/" });
    expect(isBlogEnabled("weddings", { ENABLE_BLOG: false })).toBe(false);
    expect(getNavItems("weddings", { ENABLE_BLOG: false }).some((i) => i.label === "Blog")).toBe(
      false,
    );
  });
});

describe("weddings media and empty content", () => {
  it("has five media slots, all without a photo yet", () => {
    const slots = [
      media.weddings.hero,
      media.weddings.about,
      media.weddings.stage.engagement,
      media.weddings.stage.wedding,
      media.weddings.stage.reception,
    ];
    expect(slots).toHaveLength(5);
    for (const slot of slots) expect(slot.src).toBeUndefined();
  });

  it("starts with no gallery and no testimonials", () => {
    expect(weddingsGallery).toEqual([]);
    expect(weddingsTestimonials).toEqual([]);
    expect(
      getConsentedWeddingsTestimonials([
        { quote: { en: "q" }, author: { en: "a" }, consentGiven: false },
        { quote: { en: "q2" }, author: { en: "a2" }, consentGiven: true },
      ]),
    ).toHaveLength(1);
  });
});

describe("ornaments and arch fallback", () => {
  it("renders the sprig divider as decorative", () => {
    const { container } = render(<SprigDivider />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("renders an arch fallback with an accessible label", () => {
    render(<ArchFallback label="A wedding" />);
    expect(screen.getByRole("img", { name: "A wedding" })).toBeInTheDocument();
  });

  it("MediaSlot uses the arch fallback when there is no src, and the rect fallback otherwise", () => {
    const { rerender } = render(<MediaSlot slot={{ alt: "Hero" }} shape="arch" />);
    expect(screen.getByRole("img", { name: "Hero" })).toBeInTheDocument();
    expect(document.querySelector("svg path[d^='M24 44']")).not.toBeNull();
    rerender(<MediaSlot slot={{ alt: "Hero" }} />);
    expect(document.querySelector("svg path[d^='M24 44']")).toBeNull();
  });
});

describe("ProcessSteps numberStyle and ServiceGrid", () => {
  const steps = [{ title: "One", text: "a" }];

  it("applies the circle style only when asked", () => {
    const { container, rerender } = render(<ProcessSteps heading="How" steps={steps} />);
    const list = () => container.querySelector("ol")!;
    const before = list().className;
    rerender(<ProcessSteps heading="How" steps={steps} numberStyle="circle" />);
    expect(list().className).not.toBe(before);
    expect(list().className.split(" ").length).toBeGreaterThan(before.split(" ").length - 1);
  });

  it("renders icon cards and hides when empty", () => {
    const { container, rerender } = render(
      <ServiceGrid
        heading="What we take care of"
        items={[{ icon: "venue", title: "Venue and hall", text: "Help." }]}
      />,
    );
    expect(screen.getByRole("heading", { name: "Venue and hall" })).toBeInTheDocument();
    expect(container.querySelector("svg")).not.toBeNull();
    rerender(<ServiceGrid heading="x" items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("venue status and service interest in the shared schema", () => {
  const valid = {
    name: "Asha",
    phone: "9962840408",
    eventType: "Wedding",
    consent: true as const,
    source: "weddings-home",
  };

  it("are optional", () => {
    const result = enquirySchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.serviceInterest).toEqual([]);
      expect(result.data.venueStatus).toBe("");
    }
  });

  it("accepts the listed values", () => {
    const result = enquirySchema.safeParse({
      ...valid,
      venueStatus: "We need help finding a venue",
      serviceInterest: ["Venue", "Catering", "Venue"],
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.serviceInterest).toEqual(["Venue", "Catering"]);
  });

  it("rejects values that are not in the lists", () => {
    const bad = enquirySchema.safeParse({
      ...valid,
      venueStatus: "<script>",
      serviceInterest: ["Fireworks"],
    });
    expect(bad.success).toBe(false);
    if (!bad.success) {
      const errors = collectFieldErrors(bad.error);
      expect(errors.venueStatus).toBe("Please choose one of the options.");
      expect(errors.serviceInterest).toBe("Please choose from the listed services.");
    }
  });

  it("appear in the email only when given", () => {
    const full = enquirySchema.parse({
      ...valid,
      venueStatus: "We have a venue",
      serviceInterest: ["Decoration and stage", "Full wedding planning"],
    });
    const text = buildEnquiryEmail(full).text;
    expect(text).toContain("Venue: We have a venue");
    expect(text).toContain("Services: Decoration and stage, Full wedding planning");
    const bare = buildEnquiryEmail(enquirySchema.parse(valid)).text;
    expect(bare).not.toContain("Venue:");
    expect(bare).not.toContain("Services:");
  });
});

describe("EnquiryForm in Zone 3 mode", () => {
  const fetchMock = vi.fn();
  const options = weddingsEnquiry.eventTypeOptions.map((o) => t(o));

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    fetchMock.mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true }) });
  });
  afterEach(() => vi.unstubAllGlobals());

  function renderZone3() {
    return render(
      <EnquiryForm
        eventTypeOptions={options}
        source="weddings-home"
        showGuestCount
        showVenueStatus
        showServiceInterest
        copy={weddingsEnquiry.copy}
      />,
    );
  }

  it("shows the Zone 3 labels, the venue select and the six service checkboxes", () => {
    renderZone3();
    expect(screen.getByLabelText("Preferred date (optional)")).toBeInTheDocument();
    expect(screen.getByLabelText("Number of guests")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Venue" })).toBeInTheDocument();
    const group = screen.getByRole("group", { name: "Services you are interested in" });
    expect(group.querySelectorAll("input[type='checkbox']")).toHaveLength(6);
    expect(screen.getByRole("button", { name: "Send enquiry" })).toBeInTheDocument();
  });

  it("hides the extra fields by default", () => {
    render(<EnquiryForm eventTypeOptions={options} source="main-home" />);
    expect(screen.queryByRole("combobox", { name: "Venue" })).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Services you are interested in" })).toBeNull();
  });

  it("submits venue status and selected services", async () => {
    const user = userEvent.setup();
    renderZone3();
    await user.type(screen.getByLabelText("Your name"), "Asha");
    await user.type(screen.getByLabelText("Phone number"), "9962840408");
    await user.selectOptions(screen.getByLabelText("Type of celebration"), "Wedding");
    await user.selectOptions(screen.getByRole("combobox", { name: "Venue" }), "We have a venue");
    await user.click(screen.getByLabelText("Catering"));
    await user.click(screen.getByLabelText("Full wedding planning"));
    await user.click(screen.getByLabelText("I agree to be contacted about my enquiry."));
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const body = JSON.parse((fetchMock.mock.calls[0] as [string, RequestInit])[1].body as string);
    expect(body).toMatchObject({
      venueStatus: "We have a venue",
      serviceInterest: ["Catering", "Full wedding planning"],
      source: "weddings-home",
    });
    expect(await screen.findByText("Thank you.")).toBeInTheDocument();
    expect(
      screen.getByText("We have received your details and will get back to you soon."),
    ).toBeInTheDocument();
  });

  it("can be prefilled for the event type, venue and services", async () => {
    renderZone3();
    requestEnquiryPrefill({
      eventType: "Reception",
      venueStatus: "Not decided yet",
      serviceInterest: ["Venue"],
    });
    await waitFor(() =>
      expect(screen.getByLabelText("Type of celebration")).toHaveValue("Reception"),
    );
    expect(screen.getByRole("combobox", { name: "Venue" })).toHaveValue("Not decided yet");
    expect(screen.getByRole("checkbox", { name: "Venue" })).toBeChecked();
  });
});
