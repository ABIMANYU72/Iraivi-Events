"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import {
  parseEnquiryQuery,
  type EnquiryPrefill,
  type EnquiryQueryOptions,
} from "@/lib/enquiryQuery";

type EnquiryQueryPrefillProps = {
  options: EnquiryQueryOptions;
  onPrefill: (values: EnquiryPrefill) => void;
};

/**
 * Reads the address query (?ceremony=60th&guests=g50 ...), keeps only the values the Contact page
 * allows, and hands them to the form. It draws nothing and is loaded on the client only (see
 * EnquiryForm), so the Contact page can still be built as a static page.
 */
export function EnquiryQueryPrefill({ options, onPrefill }: EnquiryQueryPrefillProps) {
  const params = useSearchParams();
  const query = params.toString();

  useEffect(() => {
    const values = parseEnquiryQuery(new URLSearchParams(query), options);
    if (Object.keys(values).length > 0) onPrefill(values);
    // The options object is built once per page render; the query is what changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return null;
}
