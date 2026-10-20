// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

const sendEnquiryEmail = vi.fn();
vi.mock("@/lib/mailer", () => ({
  sendEnquiryEmail: (...args: unknown[]) => sendEnquiryEmail(...args),
}));

import { POST } from "@/app/api/enquiry/route";
import { enquiryLimiter } from "@/lib/enquiryLimiter";

const valid = {
  name: "Asha Kumar",
  phone: "9962840408",
  eventType: "60th wedding",
  preferredDate: "",
  message: "Hello",
  consent: true,
  website: "",
  source: "main-home",
};

function post(body: unknown, ip = "9.9.9.9") {
  return POST(
    new Request("http://localhost/api/enquiry", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

beforeEach(() => {
  enquiryLimiter.reset();
  sendEnquiryEmail.mockReset();
  sendEnquiryEmail.mockResolvedValue("sent");
});

describe("POST /api/enquiry", () => {
  it("sends a valid enquiry", async () => {
    const response = await post(valid);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(sendEnquiryEmail).toHaveBeenCalledTimes(1);
    expect(sendEnquiryEmail.mock.calls[0]?.[0]).toMatchObject({ phone: "9962840408" });
  });

  it("rejects an invalid phone and an empty name on the server", async () => {
    const response = await post({ ...valid, phone: "123", name: "" });
    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body.code).toBe("validation");
    expect(body.errors.phone).toBe("Please enter a valid 10-digit mobile number.");
    expect(body.errors.name).toBe("Please enter your name.");
    expect(sendEnquiryEmail).not.toHaveBeenCalled();
  });

  it("answers a honeypot submission with success but sends nothing", async () => {
    const response = await post({ ...valid, website: "http://spam.example" });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(sendEnquiryEmail).not.toHaveBeenCalled();
  });

  it("rate limits the 6th rapid submission from one IP", async () => {
    for (let i = 0; i < 5; i += 1) {
      expect((await post(valid)).status).toBe(200);
    }
    const sixth = await post(valid);
    expect(sixth.status).toBe(429);
    expect(await sixth.json()).toEqual({ ok: false, code: "rate_limited" });
    expect((await post(valid, "8.8.8.8")).status).toBe(200);
  });

  it("returns a generic error when sending fails", async () => {
    sendEnquiryEmail.mockRejectedValue(new Error("smtp down: secret detail"));
    const response = await post(valid);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ ok: false, code: "server" });
  });

  it("rejects malformed JSON", async () => {
    expect((await post("{not json")).status).toBe(400);
  });
});
