"use client";

import { Button } from "@/components/ui/Button";
import { requestEnquiryPrefill, type EnquiryPrefill } from "@/lib/enquiryPrefill";

type PrefillButtonProps = {
  label: string;
  prefill: EnquiryPrefill;
  className?: string;
};

/** A button that fills the page's enquiry form and scrolls to it. */
export function PrefillButton({ label, prefill, className }: PrefillButtonProps) {
  return (
    <Button className={className} onClick={() => requestEnquiryPrefill(prefill)}>
      {label}
    </Button>
  );
}
