import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

const options = ["60th wedding", "Wedding", "Other"];
const fetchMock = vi.fn();

function renderForm(onSuccess?: () => void) {
  return render(
    <EnquiryForm eventTypeOptions={options} source="main-home" onSuccess={onSuccess} />,
  );
}

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Your name"), "Asha Kumar");
  await user.type(screen.getByLabelText("Phone number"), "9962840408");
  await user.selectOptions(screen.getByLabelText("Type of celebration"), "60th wedding");
  await user.click(screen.getByLabelText("I agree to be contacted about my enquiry."));
}

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  fetchMock.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("EnquiryForm", () => {
  it("shows inline errors with aria-describedby and does not call the API", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    const name = screen.getByLabelText("Your name");
    expect(name).toHaveAttribute("aria-invalid", "true");
    const describedBy = name.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy as string)).toHaveTextContent(
      "Please enter your name.",
    );
    expect(screen.getByText("Please enter a valid 10-digit mobile number.")).toBeInTheDocument();
    expect(screen.getByText("Please choose a celebration type.")).toBeInTheDocument();
    expect(screen.getByText("Please tick the consent box.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(name).toHaveFocus();
  });

  it("rejects an invalid phone on the client", async () => {
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    const phone = screen.getByLabelText("Phone number");
    await user.clear(phone);
    await user.type(phone, "12345");
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(screen.getByText("Please enter a valid 10-digit mobile number.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("submits valid data, shows success with call and WhatsApp fallbacks", async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200, json: async () => ({ ok: true }) });
    const onSuccess = vi.fn();
    const user = userEvent.setup();
    renderForm(onSuccess);
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/enquiry");
    expect(JSON.parse(init.body as string)).toMatchObject({
      name: "Asha Kumar",
      phone: "9962840408",
      eventType: "60th wedding",
      consent: true,
      source: "main-home",
    });
    // The form is replaced by the thank-you state
    expect(screen.getByText("Thank you.")).toBeInTheDocument();
    expect(
      screen.getByText("We have received your details and will get back to you soon."),
    ).toBeInTheDocument();
    expect(screen.getByText("If it is urgent, call or WhatsApp us now.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Send enquiry" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Call +91 99628 40408" })).toHaveAttribute(
      "href",
      "tel:+919962840408",
    );
    expect(screen.getByRole("link", { name: "WhatsApp us" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");
  });

  it("disables the form while sending", async () => {
    let resolveFetch: (value: unknown) => void = () => {};
    fetchMock.mockReturnValue(new Promise((resolve) => (resolveFetch = resolve)));
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(await screen.findByRole("button", { name: "Sending..." })).toBeDisabled();
    resolveFetch({ ok: true, status: 200, json: async () => ({ ok: true }) });
    expect(await screen.findByText("Thank you.")).toBeInTheDocument();
  });

  it("shows the rate limit message on 429", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 429, json: async () => ({}) });
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(
      await screen.findByText("Too many attempts. Please wait a few minutes or call us."),
    ).toBeInTheDocument();
  });

  it("shows a generic error on server failure and on network failure", async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500, json: async () => ({}) });
    const user = userEvent.setup();
    renderForm();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(
      await screen.findByText("Something went wrong. Please call or WhatsApp us instead."),
    ).toBeInTheDocument();

    fetchMock.mockRejectedValueOnce(new Error("offline"));
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    await waitFor(() =>
      expect(
        screen.getByText("Something went wrong. Please call or WhatsApp us instead."),
      ).toBeInTheDocument(),
    );
  });

  it("keeps the honeypot hidden from assistive tech", () => {
    renderForm();
    const trap = document.querySelector('input[name="website"]');
    expect(trap?.closest("[aria-hidden='true']")).not.toBeNull();
    expect(trap).toHaveAttribute("tabindex", "-1");
  });
});
