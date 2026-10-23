"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ConfettiBurst } from "@/components/graphics/ConfettiBurst";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { DrawPath } from "@/components/motion/DrawPath";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { enquiryContent as defaultCopy, MESSAGE_MAX_LENGTH } from "@/content/main/enquiry";
import type { EnquiryPrefill, EnquiryQueryOptions } from "@/lib/enquiryQuery";
import type { LocalizedString } from "@/lib/utils";
import { cx, t } from "@/lib/utils";
import { collectFieldErrors, enquirySchema, type EnquiryField } from "@/lib/validators";
import styles from "./EnquiryForm.module.css";

/**
 * Reads the address query on the client only. It draws nothing, so the server HTML is the same
 * with or without it, and the Contact page can still be built as a static page.
 */
const EnquiryQueryPrefill = dynamic(
  () => import("./EnquiryQueryPrefill").then((module) => module.EnquiryQueryPrefill),
  { ssr: false },
);

export type EnquiryFormProps = {
  eventTypeOptions: string[];
  /** Identifies the page the enquiry came from, for example "main-home" */
  source: string;
  onSuccess?: () => void;
  /** Adds the optional "Number of guests" select (Zone 2) */
  showGuestCount?: boolean;
  /** Adds the "Venue" select (Zone 3) */
  showVenueStatus?: boolean;
  /** Adds the "Services you are interested in" checkbox group (Zone 3) */
  showServiceInterest?: boolean;
  /**
   * Contact pages: the query parameters this form reads to prefill itself (for example
   * ?ceremony=60th&guests=g50). Only the listed ids are accepted.
   */
  queryOptions?: EnquiryQueryOptions;
  /** Zone-specific wording; anything omitted falls back to the shared copy */
  copy?: EnquiryCopyOverrides;
  /**
   * Draw no card of its own (no border, padding or shadow) and lay the short fields out in two
   * columns: the Contact page puts the form inside its own large form card.
   */
  bare?: boolean;
};

export type EnquiryCopyOverrides = {
  labels?: Partial<Record<keyof typeof defaultCopy.labels, LocalizedString>>;
  submit?: LocalizedString;
  /** Where "Back to home" on the thank-you state goes: the zone's home page. Defaults to "/". */
  homeHref?: string;
  /** Play a short confetti burst on the thank-you state (Zone 3) */
  celebrate?: boolean;
  /** Show a lit diya beside the drawn tick on the thank-you state (Zone 2) */
  diya?: boolean;
};

type Status = "idle" | "sending" | "success" | "error" | "rate_limited";
type FieldErrors = Partial<Record<EnquiryField, string>>;

const FIELD_ORDER: EnquiryField[] = [
  "name",
  "phone",
  "eventType",
  "preferredDate",
  "guestCount",
  "venueStatus",
  "serviceInterest",
  "message",
  "consent",
];

type ExtraFields = { guestCount: boolean; venueStatus: boolean; serviceInterest: boolean };

function readForm(form: HTMLFormElement, source: string, extra: ExtraFields) {
  const data = new FormData(form);
  const text = (key: string) => String(data.get(key) ?? "");
  return {
    name: text("name"),
    phone: text("phone"),
    eventType: text("eventType"),
    preferredDate: text("preferredDate"),
    message: text("message"),
    ...(extra.guestCount ? { guestCount: text("guestCount") } : {}),
    ...(extra.venueStatus ? { venueStatus: text("venueStatus") } : {}),
    ...(extra.serviceInterest
      ? { serviceInterest: data.getAll("serviceInterest").map((item) => String(item)) }
      : {}),
    consent: data.get("consent") === "on",
    website: text("website"),
    source,
  };
}

/** Writes prefill values into the form's fields; unknown select options are ignored. */
function applyPrefill(form: HTMLFormElement, values: EnquiryPrefill): void {
  const set = (name: "eventType" | "guestCount" | "message", value?: string) => {
    const element = form.elements.namedItem(name);
    if (!value || !element) return;
    if (element instanceof HTMLSelectElement) {
      if (Array.from(element.options).some((option) => option.value === value)) {
        element.value = value;
      }
    } else if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
      element.value = value;
    }
  };
  set("eventType", values.eventType);
  set("guestCount", values.guestCount);
  set("message", values.message);
}

export function EnquiryForm({
  eventTypeOptions,
  source,
  onSuccess,
  showGuestCount = false,
  showVenueStatus = false,
  showServiceInterest = false,
  queryOptions,
  copy: overrides,
  bare = false,
}: EnquiryFormProps) {
  const copy = {
    ...defaultCopy,
    labels: { ...defaultCopy.labels, ...overrides?.labels },
    submit: overrides?.submit ?? defaultCopy.submit,
  };
  const homeHref = overrides?.homeHref ?? "/";
  const celebrate = overrides?.celebrate ?? false;
  const diya = overrides?.diya ?? false;
  // The fields rise in one after another the first time the form scrolls into view
  const cardRef = useRevealOnView<HTMLDivElement>();
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  const id = (field: string) => `${uid}-${field}`;
  const errorId = (field: EnquiryField) => `${uid}-${field}-error`;
  const sending = status === "sending";

  // The form is replaced by the thank-you state, so move focus there for keyboard and screen reader users
  useEffect(() => {
    if (status === "success") thanksRef.current?.focus();
  }, [status]);

  function focusFirstError(found: FieldErrors) {
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const values = readForm(form, source, {
      guestCount: showGuestCount,
      venueStatus: showVenueStatus,
      serviceInterest: showServiceInterest,
    });

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const found = collectFieldErrors(parsed.error);
      setErrors(found);
      setStatus("idle");
      focusFirstError(found);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        form.reset();
        setStatus("success");
        onSuccess?.();
        return;
      }
      if (response.status === 429) {
        setStatus("rate_limited");
        return;
      }
      if (response.status === 422) {
        const body = (await response.json()) as { errors?: FieldErrors };
        const found = body.errors ?? {};
        setErrors(found);
        setStatus("idle");
        focusFirstError(found);
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const statusMessage =
    status === "rate_limited" ? t(copy.rateLimit) : status === "error" ? t(copy.error) : "";

  const hintId = (field: "phone" | "message") => `${uid}-${field}-hint`;

  function describedBy(field: EnquiryField) {
    const ids = [
      field === "phone" || field === "message" ? hintId(field) : undefined,
      errors[field] ? errorId(field) : undefined,
    ].filter(Boolean);
    return ids.length > 0 ? ids.join(" ") : undefined;
  }

  function fieldError(field: EnquiryField) {
    const message = errors[field];
    if (!message) return null;
    return (
      <p id={errorId(field)} className={styles.error}>
        {message}
      </p>
    );
  }

  if (status === "success") {
    const thanks = copy.thankYou;
    return (
      <div className={cx(styles.card, "theme-default")} data-bare={bare}>
        <div className={styles.thanks} role="status" aria-live="polite">
          {celebrate ? <ConfettiBurst /> : null}
          <DrawPath
            viewBox="0 0 48 48"
            paths={["M24 2a22 22 0 1 0 0 44a22 22 0 1 0 0-44", "M14 25l7 7 13-15"]}
            strokeWidth={3}
            seconds={0.9}
            playOnMount
            className={styles.tick}
          />
          {diya ? <DiyaGlow size={64} className={styles.thanksDiya} /> : null}
          <Heading level={3} className={styles.thanksHeading}>
            <span ref={thanksRef} tabIndex={-1}>
              {t(thanks.heading)}
            </span>
          </Heading>
          <p>{t(thanks.text)}</p>
          <p className={styles.thanksSub}>{t(thanks.sub)}</p>
          <div className={styles.fallbacks}>
            <Button href={telHref} variant="primary">
              {t(copy.callNumberButton)} {contact.phoneDisplay}
            </Button>
            <Button href={whatsappHref()} variant="whatsapp">
              {t(copy.whatsappButton)}
            </Button>
            <Button href={homeHref} variant="secondary">
              {t(thanks.homeButton)}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      data-state="visible"
      data-bare={bare}
      className={cx(styles.card, "theme-default")}
    >
      <form ref={formRef} onSubmit={onSubmit} noValidate className={styles.form}>
        {queryOptions ? (
          <EnquiryQueryPrefill
            options={queryOptions}
            onPrefill={(values) => {
              if (formRef.current) applyPrefill(formRef.current, values);
            }}
          />
        ) : null}
        <div className={styles.shortRow}>
          <div className={styles.field}>
            <input
              id={id("name")}
              placeholder=" "
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              required
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={describedBy("name")}
              disabled={sending}
            />
            <label htmlFor={id("name")}>{t(copy.labels.name)}</label>
            {/* Same reserved space as the phone field's helper line, so the two columns stay level */}
            <span className={styles.slot} aria-hidden="true" />
            {fieldError("name")}
          </div>

          <div className={styles.field}>
            <input
              id={id("phone")}
              placeholder=" "
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={describedBy("phone")}
              disabled={sending}
            />
            <label htmlFor={id("phone")}>{t(copy.labels.phone)}</label>
            <p id={hintId("phone")} className={styles.hint}>
              {t(copy.hints.phone)}
            </p>
            {fieldError("phone")}
          </div>

          <div className={styles.field}>
            <select
              id={id("eventType")}
              name="eventType"
              defaultValue=""
              required
              aria-invalid={errors.eventType ? true : undefined}
              aria-describedby={describedBy("eventType")}
              disabled={sending}
            >
              <option value="">{t(copy.selectPlaceholder)}</option>
              {eventTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <label htmlFor={id("eventType")}>{t(copy.labels.eventType)}</label>
            {fieldError("eventType")}
          </div>

          <div className={styles.field}>
            <input
              id={id("preferredDate")}
              name="preferredDate"
              type="date"
              aria-invalid={errors.preferredDate ? true : undefined}
              aria-describedby={describedBy("preferredDate")}
              disabled={sending}
            />
            <label htmlFor={id("preferredDate")}>{t(copy.labels.preferredDate)}</label>
            {fieldError("preferredDate")}
          </div>

          {showGuestCount ? (
            <div className={styles.field}>
              <select
                id={id("guestCount")}
                name="guestCount"
                defaultValue=""
                aria-invalid={errors.guestCount ? true : undefined}
                aria-describedby={describedBy("guestCount")}
                disabled={sending}
              >
                <option value="">{t(copy.selectPlaceholder)}</option>
                {copy.guestCountOptions.map((option) => (
                  <option key={t(option)} value={t(option)}>
                    {t(option)}
                  </option>
                ))}
              </select>
              <label htmlFor={id("guestCount")}>{t(copy.labels.guestCount)}</label>
              {fieldError("guestCount")}
            </div>
          ) : null}

          {showVenueStatus ? (
            <div className={styles.field}>
              <select
                id={id("venueStatus")}
                name="venueStatus"
                defaultValue=""
                aria-invalid={errors.venueStatus ? true : undefined}
                aria-describedby={describedBy("venueStatus")}
                disabled={sending}
              >
                <option value="">{t(copy.selectPlaceholder)}</option>
                {copy.venueStatusOptions.map((option) => (
                  <option key={t(option)} value={t(option)}>
                    {t(option)}
                  </option>
                ))}
              </select>
              <label htmlFor={id("venueStatus")}>{t(copy.labels.venueStatus)}</label>
              {fieldError("venueStatus")}
            </div>
          ) : null}
        </div>

        {showServiceInterest ? (
          <fieldset
            className={styles.checkGroup}
            aria-describedby={describedBy("serviceInterest")}
            disabled={sending}
          >
            <legend>{t(copy.labels.serviceInterest)}</legend>
            {copy.serviceInterestOptions.map((option) => {
              const optionId = id(`service-${t(option)}`);
              return (
                <div key={t(option)} className={styles.consent}>
                  <input id={optionId} name="serviceInterest" type="checkbox" value={t(option)} />
                  <label htmlFor={optionId}>{t(option)}</label>
                </div>
              );
            })}
            {fieldError("serviceInterest")}
          </fieldset>
        ) : null}

        <div className={cx(styles.field, styles.grow)}>
          <textarea
            id={id("message")}
            placeholder=" "
            name="message"
            rows={4}
            maxLength={MESSAGE_MAX_LENGTH}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            disabled={sending}
          />
          <label htmlFor={id("message")}>{t(copy.labels.message)}</label>
          <p id={hintId("message")} className={styles.hint}>
            {t(copy.hints.message)}
          </p>
          {fieldError("message")}
        </div>

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it */}
        <div className={styles.trap} aria-hidden="true">
          <label htmlFor={id("website")}>Website</label>
          <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className={styles.consent}>
          <input
            id={id("consent")}
            name="consent"
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy("consent")}
            disabled={sending}
          />
          <label htmlFor={id("consent")}>{t(copy.consent)}</label>
        </div>
        {fieldError("consent")}

        <Button
          type="submit"
          disabled={sending}
          aria-busy={sending}
          className={styles.submit}
          fullWidth
        >
          {sending ? t(copy.sending) : t(copy.submit)}
        </Button>

        <div role="status" aria-live="polite" className={styles.status}>
          {statusMessage ? <p className={styles.failure}>{statusMessage}</p> : null}
        </div>

        {status === "error" || status === "rate_limited" ? (
          <div className={styles.fallbacks}>
            <Button href={telHref} variant="secondary">
              {t(copy.callButton)} {contact.phoneDisplay}
            </Button>
            <Button href={whatsappHref()} variant="whatsapp">
              {t(copy.whatsappButton)}
            </Button>
          </div>
        ) : null}
      </form>
    </div>
  );
}
