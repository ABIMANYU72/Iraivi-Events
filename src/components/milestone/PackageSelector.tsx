"use client";

import { useId, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { requestEnquiryPrefill } from "@/lib/enquiryPrefill";
import styles from "./PackageSelector.module.css";

export type SelectorOption = { id: string; label: string; guestCount?: string };

type PackageSelectorProps = {
  guests: SelectorOption[];
  kaalam: SelectorOption[];
  services: SelectorOption[];
  groupLabels: { guests: string; kaalam: string; service: string };
  /** For example "{guests} · {kaalam} · {service}" */
  summaryTemplate: string;
  /** Shown only when set, for example when a starting price is switched on */
  pricingLine?: string;
  /** Heading and body of the result card ("Your selection") */
  resultHeading?: string;
  resultBody?: string;
  buttonLabel: string;
  footnote: string;
  /** Optional inclusion lists keyed by service option id; rendered only when present */
  inclusions?: Record<string, string[]>;
  inclusionsHeading?: string;
  /** Text put at the start of the prefilled message */
  messagePrefix: string;
  /** Value to select in the enquiry form when the visitor has not chosen a ceremony yet */
  fallbackEventType: string;
  /** The Services page gives the selector more room */
  wide?: boolean;
};

export function fillSummary(
  template: string,
  values: { guests: string; kaalam: string; service: string },
): string {
  return template
    .replace("{guests}", values.guests)
    .replace("{kaalam}", values.kaalam)
    .replace("{service}", values.service);
}

type GroupProps = {
  name: string;
  legend: string;
  options: SelectorOption[];
  value: string;
  onChange: (id: string) => void;
};

function RadioGroup({ name, legend, options, value, onChange }: GroupProps) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      <div
        className={styles.options}
        style={
          {
            "--count": options.length,
            "--index": Math.max(
              0,
              options.findIndex((option) => option.id === value),
            ),
          } as CSSProperties
        }
      >
        <span className={styles.slider} aria-hidden="true" />
        {options.map((option) => (
          <label key={option.id} className={styles.option}>
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className={styles.radio}
            />
            <span className={styles.pill}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function PackageSelector(props: PackageSelectorProps) {
  const uid = useId();
  const [guestId, setGuestId] = useState(props.guests[0]?.id ?? "");
  const [kaalamId, setKaalamId] = useState(props.kaalam[0]?.id ?? "");
  const [serviceId, setServiceId] = useState(props.services[0]?.id ?? "");

  const guest = props.guests.find((option) => option.id === guestId);
  const kaalam = props.kaalam.find((option) => option.id === kaalamId);
  const service = props.services.find((option) => option.id === serviceId);
  const summary = fillSummary(props.summaryTemplate, {
    guests: guest?.label ?? "",
    kaalam: kaalam?.label ?? "",
    service: service?.label ?? "",
  });
  const inclusionList = props.inclusions?.[serviceId] ?? [];

  function onAsk() {
    requestEnquiryPrefill({
      eventType: props.fallbackEventType,
      onlyIfEmpty: ["eventType"],
      guestCount: guest?.guestCount,
      message: `${props.messagePrefix} ${summary}`,
    });
  }

  return (
    <div className={styles.selector} data-wide={props.wide ? "true" : "false"}>
      <div className={styles.groups}>
        <RadioGroup
          name={`${uid}-guests`}
          legend={props.groupLabels.guests}
          options={props.guests}
          value={guestId}
          onChange={setGuestId}
        />
        <RadioGroup
          name={`${uid}-kaalam`}
          legend={props.groupLabels.kaalam}
          options={props.kaalam}
          value={kaalamId}
          onChange={setKaalamId}
        />
        <RadioGroup
          name={`${uid}-service`}
          legend={props.groupLabels.service}
          options={props.services}
          value={serviceId}
          onChange={setServiceId}
        />
      </div>

      <div className={styles.ticket}>
        <div className={styles.result}>
          {/* A brief gold glow each time the selection changes */}
          <span key={summary} className={styles.glow} aria-hidden="true" />
          {props.resultHeading ? (
            <p className={styles.resultHeading}>{props.resultHeading}</p>
          ) : null}
          <p
            className={styles.summary}
            role="status"
            aria-live="polite"
            data-testid="package-summary"
          >
            <span key={summary} className={styles.fade}>
              {summary}
            </span>
          </p>
          {props.resultBody ? <p className={styles.resultBody}>{props.resultBody}</p> : null}
          {props.pricingLine ? (
            <p className={styles.price} data-testid="package-price">
              {props.pricingLine}
            </p>
          ) : null}
          {inclusionList.length > 0 ? (
            <div>
              {props.inclusionsHeading ? (
                <p className={styles.incHeading}>{props.inclusionsHeading}</p>
              ) : null}
              <ul className={styles.inclusions}>
                {inclusionList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <Button onClick={onAsk}>{props.buttonLabel}</Button>
          <p className={styles.footnote}>{props.footnote}</p>
        </div>
      </div>
    </div>
  );
}
