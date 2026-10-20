import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ArrangementOptions } from "@/components/milestone/ArrangementOptions";
import { fillSummary, PackageSelector } from "@/components/milestone/PackageSelector";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import { getPricingLine } from "@/lib/pricing";
import { t } from "@/lib/utils";

const props = {
  guests: [
    { id: "g50", label: "50 Guests", guestCount: "Up to 50" },
    { id: "g100", label: "100 Guests", guestCount: "50 to 100" },
  ],
  kaalam: [
    { id: "oru", label: "Oru Kaalam" },
    { id: "irandu", label: "Irandu Kaalam" },
  ],
  services: [
    { id: "basic", label: "Basic" },
    { id: "premium", label: "Premium" },
  ],
  groupLabels: { guests: "Guests", kaalam: "Kaalam", service: "Service" },
  summaryTemplate: "{guests} · {kaalam} · {service}",
  pricingLine: "Price shared on call",
  buttonLabel: "Ask about this arrangement",
  footnote: "Exact inclusions are confirmed in your personalised plan.",
  messagePrefix: "I would like to ask about this arrangement:",
  fallbackEventType: "Not sure yet",
};

describe("fillSummary()", () => {
  it("fills the template", () => {
    expect(
      fillSummary("{guests} · {kaalam} · {service}", { guests: "A", kaalam: "B", service: "C" }),
    ).toBe("A · B · C");
  });
});

describe("PackageSelector", () => {
  it("renders three radio groups with the first options selected and announces the summary", () => {
    render(<PackageSelector {...props} />);
    expect(screen.getByRole("group", { name: "Guests" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Kaalam" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Service" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(6);
    expect(screen.getByRole("radio", { name: "50 Guests" })).toBeChecked();
    const summary = screen.getByRole("status");
    expect(summary).toHaveAttribute("aria-live", "polite");
    expect(summary).toHaveTextContent("50 Guests · Oru Kaalam · Basic");
  });

  it("updates the summary when options change, by mouse and keyboard", async () => {
    const user = userEvent.setup();
    render(<PackageSelector {...props} />);
    await user.click(screen.getByRole("radio", { name: "Premium" }));
    expect(screen.getByRole("status")).toHaveTextContent("50 Guests · Oru Kaalam · Premium");

    screen.getByRole("radio", { name: "Oru Kaalam" }).focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Irandu Kaalam" })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("50 Guests · Irandu Kaalam · Premium");
  });

  it("shows the pricing line it is given", () => {
    render(
      <PackageSelector
        {...props}
        pricingLine="Packages start from ₹90,000. Final cost depends on your selection."
      />,
    );
    expect(screen.getByTestId("package-price")).toHaveTextContent("Packages start from ₹90,000");
  });

  it("shows inclusions only when present for the selected service", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<PackageSelector {...props} />);
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    rerender(
      <PackageSelector
        {...props}
        inclusions={{ basic: ["Pooja arrangement"] }}
        inclusionsHeading="What is included"
      />,
    );
    expect(screen.getByText("Pooja arrangement")).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: "Premium" }));
    expect(screen.queryByText("Pooja arrangement")).not.toBeInTheDocument();
  });

  it("prefills the enquiry form with guest count and message", async () => {
    const user = userEvent.setup();
    render(
      <>
        <div id="enquiry">
          <EnquiryForm
            eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((o) => t(o))}
            source="milestone-home"
            showGuestCount
            copy={milestoneEnquiry.copy}
          />
        </div>
        <PackageSelector {...props} />
      </>,
    );
    await user.click(screen.getByRole("radio", { name: "100 Guests" }));
    await user.click(screen.getByRole("radio", { name: "Irandu Kaalam" }));
    await user.click(screen.getByRole("button", { name: "Ask about this arrangement" }));

    await waitFor(() => expect(screen.getByLabelText("Number of guests")).toHaveValue("50 to 100"));
    expect(screen.getByLabelText("Your Message")).toHaveValue(
      "I would like to ask about this arrangement: 100 Guests · Irandu Kaalam · Basic",
    );
    expect(screen.getByLabelText("Ceremony")).toHaveValue("Not sure yet");
  });

  it("does not overwrite a ceremony the visitor already chose", async () => {
    const user = userEvent.setup();
    render(
      <>
        <div id="enquiry">
          <EnquiryForm
            eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((o) => t(o))}
            source="milestone-home"
            showGuestCount
            copy={milestoneEnquiry.copy}
          />
        </div>
        <PackageSelector {...props} />
      </>,
    );
    await user.selectOptions(screen.getByLabelText("Ceremony"), "80th wedding (Sadabishekam)");
    await user.click(screen.getByRole("button", { name: "Ask about this arrangement" }));
    await waitFor(() => expect(screen.getByLabelText("Number of guests")).toHaveValue("Up to 50"));
    expect(screen.getByLabelText("Ceremony")).toHaveValue("80th wedding (Sadabishekam)");
  });
});

describe("ArrangementOptions", () => {
  it("uses the exact Zone 2 labels and copy", () => {
    render(<ArrangementOptions />);
    expect(
      screen.getByRole("heading", { name: "Ceremony Arrangement Options" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Oru Kaalam" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Irandu Kaalam" })).toBeInTheDocument();
    expect(
      screen.getByText("Exact inclusions are confirmed in your personalised plan."),
    ).toBeInTheDocument();
    expect(screen.getByText("Your selection")).toBeInTheDocument();
    expect(
      screen.getByText(
        "We will share what this arrangement includes and the cost when we talk. Call or send your details.",
      ),
    ).toBeInTheDocument();
    // The "price shared on call" line is replaced by the result card text
    expect(screen.queryByTestId("package-price")).not.toBeInTheDocument();
  });
});

describe("getPricingLine()", () => {
  const pricing = {
    display: "on-request" as const,
    startingFrom: 90000,
    onRequestText: "Price shared on call",
    fromText: "Packages start from ₹90,000. Final cost depends on your selection.",
  };

  it("shows the on-request text by default", () => {
    expect(getPricingLine(pricing)).toBe("Price shared on call");
  });

  it("shows the from text when the flag is switched", () => {
    expect(getPricingLine({ ...pricing, display: "from" })).toBe(
      "Packages start from ₹90,000. Final cost depends on your selection.",
    );
  });

  it("keeps the amount in step with startingFrom", () => {
    expect(getPricingLine({ ...pricing, display: "from", startingFrom: 125000 })).toBe(
      "Packages start from ₹1,25,000. Final cost depends on your selection.",
    );
  });
});
