"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { contact } from "@/config/contact";
import { site } from "@/config/site";
import { zones, type ZoneId } from "@/config/zones";
import styles from "./MapCard.module.css";

type MapCardProps = {
  src: string;
  title: string;
  buttonLabel: string;
  note: string;
  /** Which zone's logo and frame: Zone 2 is scalloped, Zone 3 arch-cornered, Zone 1 plain */
  zone?: ZoneId;
  /** The two plain links to Google Maps; no API key and nothing loads from Google for them */
  directionsLabel?: string;
  openLabel?: string;
  /**
   * Only the map and Load map, filling the box it is put in: no frame and no address card, for a
   * panel that shows the address and the links itself
   */
  bare?: boolean;
};

const FRAMES: Record<ZoneId, "plain" | "scallop" | "arch"> = {
  main: "plain",
  milestone: "scallop",
  weddings: "arch",
};

/** The town of the address (its third line) and the second place the business serves, from config. */
const TOWN = contact.addressLines[2] ?? "";
const OTHER_PLACE = site.areaServed.find((place) => place !== TOWN && place !== "Tamil Nadu") ?? "";

const DESTINATION = encodeURIComponent(contact.addressLines.join(", "));
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${DESTINATION}`;
export const OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${DESTINATION}`;

/**
 * "Find us": a wide feature card. Until the visitor presses "Load map" it shows a drawn map (token
 * colours: land, roads, a river, a glowing gold pin) with a frosted address card and two plain
 * Google Maps links. Google itself is requested only after the click; the embed then fades in over
 * the drawing, warmed to the palette until it is hovered, and the address card moves to the corner.
 */
export function MapCard({
  src,
  title,
  buttonLabel,
  note,
  zone = "main",
  directionsLabel = "Get directions",
  openLabel = "Open in Google Maps",
  bare = false,
}: MapCardProps) {
  const [loaded, setLoaded] = useState(false);
  const entry = zones.find((item) => item.id === zone) ?? zones[0]!;
  return (
    <div className={styles.frame} data-frame={FRAMES[zone]} data-bare={bare || undefined}>
      <div className={styles.stage} data-loaded={loaded}>
        <svg
          className={styles.art}
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          {/* Land: soft sandal with a few slightly warmer and paler blocks */}
          <rect width="1200" height="420" className={styles.land} />
          <g className={styles.blocks}>
            <rect x="40" y="40" width="190" height="110" rx="18" />
            <rect x="270" y="210" width="230" height="140" rx="22" />
            <rect x="560" y="40" width="200" height="90" rx="18" />
            <rect x="780" y="230" width="210" height="130" rx="22" />
            <rect x="960" y="50" width="190" height="120" rx="20" />
            <rect x="60" y="270" width="170" height="110" rx="18" />
          </g>
          {/* The river: a wide soft band with a paler centre line */}
          <path
            d="M-40 300C120 260 230 330 380 290S640 200 780 250 1040 340 1240 280"
            className={styles.river}
          />
          <path
            d="M-40 300C120 260 230 330 380 290S640 200 780 250 1040 340 1240 280"
            className={styles.riverLight}
          />
          {/* Roads: pale ribbons with a thin dashed centre */}
          <g className={styles.roads}>
            <path d="M-20 130C160 150 300 90 470 120S780 170 1220 90" />
            <path d="M520 -20C560 90 590 170 600 440" />
            <path d="M250 440C290 330 330 220 420 120" />
            <path d="M880 -20C860 90 900 190 960 440" />
            <path d="M-20 360C200 340 360 380 560 360" />
          </g>
          <g className={styles.dashes}>
            <path d="M-20 130C160 150 300 90 470 120S780 170 1220 90" />
            <path d="M520 -20C560 90 590 170 600 440" />
          </g>
          {/* Places named in the site's own configuration, and nothing else */}
          {OTHER_PLACE ? (
            <g className={styles.place}>
              <circle cx="900" cy="120" r="6" />
              <text x="914" y="125">
                {OTHER_PLACE}
              </text>
            </g>
          ) : null}
          <g className={styles.town}>
            <circle cx="600" cy="176" r="5" className={styles.townDot} />
            <text x="518" y="236" textAnchor="start">
              {TOWN}
            </text>
          </g>
          {/* The pin on the town, with a slow ring pulse */}
          <g className={styles.pin}>
            <circle cx="600" cy="176" r="18" className={styles.ring} />
            <circle cx="600" cy="176" r="18" className={`${styles.ring} ${styles.ringLate}`} />
            <circle cx="600" cy="176" r="30" className={styles.glow} />
            <path
              d="M600 118c-17 0-30 13-30 30 0 22 30 52 30 52s30-30 30-52c0-17-13-30-30-30Z"
              className={styles.pinBody}
            />
            <circle cx="600" cy="148" r="10" className={styles.pinHole} />
          </g>
        </svg>

        {loaded ? (
          <iframe
            title={title}
            src={src}
            className={styles.iframe}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : null}
        <span className={styles.shadow} aria-hidden="true" />

        {bare ? null : (
          <div className={styles.address}>
            <Image
              src={entry.logo.src}
              alt=""
              width={88}
              height={88}
              sizes="44px"
              className={styles.logo}
            />
            <div className={styles.addressText}>
              <address>
                {contact.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <a className={styles.phone} href={`tel:${contact.phoneTel}`}>
                {contact.phoneDisplay}
              </a>
            </div>
            <div className={styles.links}>
              <Button href={DIRECTIONS_URL} variant="primary">
                {directionsLabel}
              </Button>
              <Button href={OPEN_URL} variant="secondary">
                {openLabel}
              </Button>
            </div>
          </div>
        )}

        {!loaded ? (
          <div className={styles.load}>
            <p className={styles.note}>{note}</p>
            <Button onClick={() => setLoaded(true)} className={styles.button}>
              {buttonLabel}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
