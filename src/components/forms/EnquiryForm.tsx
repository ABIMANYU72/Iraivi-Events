"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { enquiryContent as defaultCopy, MESSAGE_MAX_LENGTH } from "@/content/main/enquiry";
import { ENQUIRY_PREFILL_EVENT, type EnquiryPrefill } from "@/lib/enquiryPrefill";
import type { LocalizedString } from "@/lib/utils";
import { cx, t } from "@/lib/utils";
import { collectFieldErrors, enquirySchema, type EnquiryField } from "@/lib/validators";
import styles from "./EnquiryForm.module.css";

export type EnquiryFormProps = {
  eventTypeOptions: string[];
  /** Identifies the page the enquiry came from, for example "main-home" */
  source: string;
  onSuccess?: () => void;
  /** Adds the optional "Number of guests" select (Zone 2) */
  showGuestCount?: boolean;
  /** Initial values; the form also listens for prefill requests from other components */
  prefill?: EnquiryPrefill;
  /** Zone-specific wording; anything omitted falls back to the shared copy */
  copy?: EnquiryCopyOverrides;
};

export type EnquiryCopyOverrides = {
  labels?: Partial<Record<keyof typeof defaultCopy.labels, LocalizedString>>;
  submit?: LocalizedString;
  success?: LocalizedString;
};

type Status = "idle" | "sending" | "success" | "error" | "rate_limited";
type FieldErrors = Partial<Record<EnquiryField, string>>;

const FIELD_ORDER: EnquiryField[] = [
  "name",
  "phone",
  "eventType",
  "preferredDate",
  "guestCount",
  "message",
  "consent",
];

function readForm(form: HTMLFormElement, source: string, includeGuestCount: boolean) {
  const data = new FormData(form);
  const text = (key: string) => String(data.get(key) ?? "");
  return {
    name: text("name"),
    phone: text("phone"),
    eventType: text("eventType"),
    preferredDate: text("preferredDate"),
    message: text("message"),
    ...(includeGuestCount ? { guestCount: text("guestCount") } : {}),
    consent: data.get("consent") === "on",
    website: text("website"),
    source,
  };
}

export function EnquiryForm({
  eventTypeOptions,
  source,
  onSuccess,
  showGuestCount = false,
  prefill,
  copy: overrides,
}: EnquiryFormProps) {
  const copy = {
    ...defaultCopy,
    labels: { ...defaultCopy.labels, ...overrides?.labels },
    submit: overrides?.submit ?? defaultCopy.submit,
    success: overrides?.success ?? defaultCopy.success,
  };
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  const id = (field: string) => `${uid}-${field}`;
  const errorId = (field: EnquiryField) => `${uid}-${field}-error`;
  const sending = status === "sending";

  // Other components (for example the arrangement selector) can ask this form to fill fields
  useEffect(() => {
    function apply(values: EnquiryPrefill) {
      const form = formRef.current;
      if (!form) return;
      const set = (name: string, value: string | undefined) => {
        const element = form.elements.namedItem(name);
        if (!value || !element) return;
        if (
          values.onlyIfEmpty?.includes(name as "eventType" | "guestCount" | "message") &&
          "value" in element &&
          element.value
        ) {
          return;
        }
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
    apply(prefill ?? {});
    const listener = (event: Event) => apply((event as CustomEvent<EnquiryPrefill>).detail ?? {});
    window.addEventListener(ENQUIRY_PREFILL_EVENT, listener);
    return () => window.removeEventListener(ENQUIRY_PREFILL_EVENT, listener);
  }, [prefill]);

  function focusFirstError(found: FieldErrors) {
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const values = readForm(form, source, showGuestCount);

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
    status === "success"
      ? t(copy.success)
      : status === "rate_limited"
        ? t(copy.rateLimit)
        : status === "error"
          ? t(copy.error)
          : "";

  function describedBy(field: EnquiryField) {
    return errors[field] ? errorId(field) : undefined;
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

  return (
    <div className={cx(styles.card, "theme-default")}>
      <form ref={formRef} onSubmit={onSubmit} noValidate className={styles.form}>
        <div className={styles.field}>
          <label htmlFor={id("name")}>{t(copy.labels.name)}</label>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            disabled={sending}
          />
          {fieldError("name")}
        </div>

        <div className={styles.field}>
          <label htmlFor={id("phone")}>{t(copy.labels.phone)}</label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
            disabled={sending}
          />
          {fieldError("phone")}
        </div>

        <div className={styles.field}>
          <label htmlFor={id("eventType")}>{t(copy.labels.eventType)}</label>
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
          {fieldError("eventType")}
        </div>

        <div className={styles.field}>
          <label htmlFor={id("preferredDate")}>{t(copy.labels.preferredDate)}</label>
          <input
            id={id("preferredDate")}
            name="preferredDate"
            type="date"
            aria-invalid={errors.preferredDate ? true : undefined}
            aria-describedby={describedBy("preferredDate")}
            disabled={sending}
          />
          {fieldError("preferredDate")}
        </div>

        {showGuestCount ? (
          <div className={styles.field}>
            <label htmlFor={id("guestCount")}>{t(copy.labels.guestCount)}</label>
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
            {fieldError("guestCount")}
          </div>
        ) : null}

        <div className={styles.field}>
          <label htmlFor={id("message")}>{t(copy.labels.message)}</label>
          <textarea
            id={id("message")}
            name="message"
            rows={4}
            maxLength={MESSAGE_MAX_LENGTH}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            disabled={sending}
          />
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

        <Button type="submit" disabled={sending} fullWidth>
          {sending ? t(copy.sending) : t(copy.submit)}
        </Button>

        <div role="status" aria-live="polite" className={styles.status}>
          {statusMessage ? (
            <p className={status === "success" ? styles.success : styles.failure}>
              {statusMessage}
            </p>
          ) : null}
        </div>

        {status !== "idle" && status !== "sending" ? (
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
