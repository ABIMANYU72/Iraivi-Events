export const ENQUIRY_PREFILL_EVENT = "iraivi:enquiry-prefill";

export type EnquiryPrefill = {
  eventType?: string;
  guestCount?: string;
  venueStatus?: string;
  serviceInterest?: string[];
  message?: string;
  /** Fields to fill only when the visitor has not already chosen or typed something */
  onlyIfEmpty?: Array<"eventType" | "guestCount" | "venueStatus" | "message">;
};

/**
 * Asks the enquiry form on the page to fill some fields, then scrolls to it and focuses its first
 * field. Safe to call on pages without a form (nothing happens).
 */
export function requestEnquiryPrefill(prefill: EnquiryPrefill, targetId: string = "enquiry"): void {
  window.dispatchEvent(new CustomEvent<EnquiryPrefill>(ENQUIRY_PREFILL_EVENT, { detail: prefill }));
  const target = document.getElementById(targetId);
  if (!target) return;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  target.scrollIntoView?.({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  target.querySelector<HTMLElement>("input:not([tabindex='-1']), select, textarea")?.focus({
    preventScroll: true,
  });
}
