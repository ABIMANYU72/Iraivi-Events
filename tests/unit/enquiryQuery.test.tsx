import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import { milestoneCeremonies } from "@/content/milestone/home";
import {
  guestOptions,
  kaalamOptions,
  packageCopy,
  serviceLevels,
} from "@/content/milestone/packages";
import { weddingsEnquiry } from "@/content/weddings/enquiry";
import { weddingStages } from "@/content/weddings/home";
import { enquiryQueryHref, parseEnquiryQuery, type EnquiryQueryOptions } from "@/lib/enquiryQuery";
import { t } from "@/lib/utils";

let currentParams = new URLSearchParams();
vi.mock("next/navigation", () => ({ useSearchParams: () => currentParams }));

beforeEach(() => {
  currentParams = new URLSearchParams();
});

const zone2Options: EnquiryQueryOptions = {
  eventTypes: Object.fromEntries(milestoneCeremonies.map((c) => [c.queryId, t(c.eventType)])),
  guests: Object.fromEntries(
    guestOptions.map((o) => [o.id, { guestCount: o.guestCount, label: t(o.label) }]),
  ),
  kaalam: Object.fromEntries(kaalamOptions.map((o) => [o.id, t(o.label)])),
  services: Object.fromEntries(serviceLevels.map((o) => [o.id, t(o.label)])),
  message: { prefix: t(packageCopy.messagePrefix), summaryTemplate: packageCopy.summaryTemplate },
  fallbackEventType: "Not sure yet",
};

const zone3Options: EnquiryQueryOptions = {
  eventTypes: Object.fromEntries(weddingStages.map((s) => [s.id, t(s.eventType)])),
};

describe("enquiryQueryHref()", () => {
  it("points at the zone's Contact page form", () => {
    expect(enquiryQueryHref("main")).toBe("/contactus#enquiry");
    expect(enquiryQueryHref("weddings", { event: "reception" })).toBe(
      "/weddings/contactus?event=reception#enquiry",
    );
    expect(
      enquiryQueryHref("milestone", {
        ceremony: "60th",
        guests: "g50",
        kaalam: "oru",
        service: "premium",
      }),
    ).toBe(
      "/60th-wedding-thirukkadaiyur/contactus?ceremony=60th&guests=g50&kaalam=oru&service=premium#enquiry",
    );
  });
});

describe("parseEnquiryQuery()", () => {
  it("maps the allowed ids to form values", () => {
    const result = parseEnquiryQuery(
      new URLSearchParams("ceremony=60th&guests=g50&kaalam=oru&service=premium"),
      zone2Options,
    );
    expect(result).toEqual({
      eventType: "60th wedding (Shashtiapthapoorthi)",
      guestCount: "Up to 50",
      message: "I would like to ask about this arrangement: 50 Guests · Oru Kaalam · Premium",
    });
  });

  it("ignores values that are not on the allowed lists", () => {
    const result = parseEnquiryQuery(
      new URLSearchParams("ceremony=<script>&guests=g999&kaalam=__proto__&service=constructor"),
      zone2Options,
    );
    expect(result).toEqual({});
  });

  it("falls back to the default ceremony when only an arrangement is chosen", () => {
    const result = parseEnquiryQuery(new URLSearchParams("guests=g100"), zone2Options);
    expect(result).toEqual({ eventType: "Not sure yet", guestCount: "50 to 100" });
  });

  it("builds no message unless guests, kaalam and service are all valid", () => {
    const result = parseEnquiryQuery(new URLSearchParams("guests=g50&kaalam=oru"), zone2Options);
    expect(result.message).toBeUndefined();
  });

  it("reads ?event= for Zone 3 stages", () => {
    expect(parseEnquiryQuery(new URLSearchParams("event=reception"), zone3Options)).toEqual({
      eventType: "Reception",
    });
    expect(parseEnquiryQuery(new URLSearchParams("event=nope"), zone3Options)).toEqual({});
  });
});

describe("EnquiryForm prefill from the address", () => {
  const zone2Types = milestoneEnquiry.eventTypeOptions.map((o) => t(o));

  it("fills the ceremony, guest count and message in Zone 2", async () => {
    currentParams = new URLSearchParams("ceremony=80th&guests=g100&kaalam=irandu&service=basic");
    render(
      <EnquiryForm
        eventTypeOptions={zone2Types}
        source="milestone-contact"
        showGuestCount
        queryOptions={zone2Options}
        copy={milestoneEnquiry.copy}
      />,
    );
    await waitFor(() =>
      expect(screen.getByLabelText("Ceremony")).toHaveValue("80th wedding (Sadabishekam)"),
    );
    expect(screen.getByLabelText("Number of guests")).toHaveValue("50 to 100");
    expect(screen.getByLabelText("Your Message")).toHaveValue(
      "I would like to ask about this arrangement: 100 Guests · Irandu Kaalam · Basic",
    );
  });

  it("fills the event type in Zone 3 and leaves invalid values alone", async () => {
    currentParams = new URLSearchParams("event=engagement");
    const { unmount } = render(
      <EnquiryForm
        eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((o) => t(o))}
        source="weddings-contact"
        showGuestCount
        queryOptions={zone3Options}
        copy={weddingsEnquiry.copy}
      />,
    );
    await waitFor(() =>
      expect(screen.getByLabelText("Type of celebration")).toHaveValue("Engagement"),
    );
    unmount();

    currentParams = new URLSearchParams("event=%3Cb%3Ehack");
    render(
      <EnquiryForm
        eventTypeOptions={weddingsEnquiry.eventTypeOptions.map((o) => t(o))}
        source="weddings-contact"
        queryOptions={zone3Options}
        copy={weddingsEnquiry.copy}
      />,
    );
    expect(screen.getByLabelText("Type of celebration")).toHaveValue("");
  });
});
