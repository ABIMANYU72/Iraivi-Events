import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import { buildEnquiryEmail } from "@/lib/mailer";
import { requestEnquiryPrefill } from "@/lib/enquiryPrefill";
import { collectFieldErrors, enquirySchema } from "@/lib/validators";
import { t } from "@/lib/utils";

const options = milestoneEnquiry.eventTypeOptions.map((o) => t(o));
const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockReset();
  fetchMock.mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true }) });
});
afterEach(() => vi.unstubAllGlobals());

const valid = {
  name: "Asha",
  phone: "9962840408",
  eventType: "Not sure yet",
  consent: true as const,
  source: "milestone-home",
};

describe("guestCount in the shared schema", () => {
  it("is optional", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, guestCount: "" }).success).toBe(true);
  });

  it("accepts the four options and rejects anything else", () => {
    for (const guestCount of ["Up to 50", "50 to 100", "More than 100", "Not sure yet"]) {
      expect(enquirySchema.safeParse({ ...valid, guestCount }).success).toBe(true);
    }
    const bad = enquirySchema.safeParse({ ...valid, guestCount: "<b>500</b>" });
    expect(bad.success).toBe(false);
    if (!bad.success) {
      expect(collectFieldErrors(bad.error).guestCount).toBe("Please choose one of the options.");
    }
  });

  it("is included in the email only when given", () => {
    const withGuests = enquirySchema.parse({ ...valid, guestCount: "50 to 100" });
    expect(buildEnquiryEmail(withGuests).text).toContain("Guests: 50 to 100");
    expect(buildEnquiryEmail(enquirySchema.parse(valid)).text).not.toContain("Guests:");
  });
});

describe("EnquiryForm in Zone 2 mode", () => {
  function renderZone2(prefill?: { eventType?: string; guestCount?: string; message?: string }) {
    return render(
      <EnquiryForm
        eventTypeOptions={options}
        source="milestone-home"
        showGuestCount
        prefill={prefill}
        copy={milestoneEnquiry.copy}
      />,
    );
  }

  it("uses Zone 2 labels and button", () => {
    renderZone2();
    expect(screen.getByLabelText("Your Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Your Phone Number")).toBeInTheDocument();
    expect(screen.getByLabelText("Ceremony")).toBeInTheDocument();
    expect(screen.getByLabelText("Number of guests")).toBeInTheDocument();
    expect(screen.getByLabelText("Your Message")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send Message" })).toBeInTheDocument();
  });

  it("does not show the guest count field by default", () => {
    render(<EnquiryForm eventTypeOptions={options} source="main-home" />);
    expect(screen.queryByLabelText("Number of guests")).not.toBeInTheDocument();
  });

  it("sends guestCount and shows the Zone 2 success message", async () => {
    const user = userEvent.setup();
    renderZone2();
    await user.type(screen.getByLabelText("Your Name"), "Asha");
    await user.type(screen.getByLabelText("Your Phone Number"), "9962840408");
    await user.selectOptions(screen.getByLabelText("Ceremony"), "80th wedding (Sadabishekam)");
    await user.selectOptions(screen.getByLabelText("Number of guests"), "50 to 100");
    await user.click(screen.getByLabelText("I agree to be contacted about my enquiry."));
    await user.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const body = JSON.parse((fetchMock.mock.calls[0] as [string, RequestInit])[1].body as string);
    expect(body).toMatchObject({ guestCount: "50 to 100", source: "milestone-home" });
    expect(await screen.findByText("Thank you.")).toBeInTheDocument();
    expect(
      screen.getByText("We have received your details and will get back to you soon."),
    ).toBeInTheDocument();
  });

  it("applies the initial prefill prop", () => {
    renderZone2({
      eventType: "Not sure yet",
      guestCount: "Up to 50",
      message: "Hello there",
    });
    expect(screen.getByLabelText("Ceremony")).toHaveValue("Not sure yet");
    expect(screen.getByLabelText("Number of guests")).toHaveValue("Up to 50");
    expect(screen.getByLabelText("Your Message")).toHaveValue("Hello there");
  });

  it("fills fields when another component requests a prefill, ignoring unknown options", async () => {
    renderZone2();
    requestEnquiryPrefill({
      guestCount: "More than 100",
      message: "Arrangement: 100 Guests",
      eventType: "Not a real option",
    });
    await waitFor(() =>
      expect(screen.getByLabelText("Number of guests")).toHaveValue("More than 100"),
    );
    expect(screen.getByLabelText("Your Message")).toHaveValue("Arrangement: 100 Guests");
    expect(screen.getByLabelText("Ceremony")).toHaveValue("");
  });
});
