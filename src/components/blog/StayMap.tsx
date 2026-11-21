"use client";

import { useState } from "react";
import styles from "./StayMap.module.css";

const PLACE = "Sri Amirthaghateswarar Temple, Thirukadaiyur, Tamil Nadu";
const OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE)}`;
const EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(PLACE)}&output=embed`;
const route = (from: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(PLACE)}`;

/**
 * A drawn map of the temple and the two fallback towns, with distance estimates. It is a sketch,
 * not to scale. Google is requested only after "Load live map" is pressed.
 */
export function StayMap() {
  const [live, setLive] = useState(false);
  return (
    <figure className={styles.wrap} data-section="stay-map">
      <div className={styles.stage}>
        {live ? (
          <iframe
            className={styles.frame}
            title="Map of Thirukadaiyur"
            src={EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <svg
            viewBox="0 0 800 420"
            role="img"
            aria-labelledby="stay-map-title"
            className={styles.art}
          >
            <title id="stay-map-title">
              Sketch map: Thirukadaiyur temple on the coast, Mayiladuthurai to the west and Karaikal
              to the south
            </title>
            <rect width="800" height="420" className={styles.land} />
            <path d="M600 0C640 70 590 130 640 200S700 300 660 420H800V0Z" className={styles.sea} />
            <path
              d="M650 60q20 -10 40 0t40 0M660 160q20 -10 40 0t40 0M690 260q20 -10 40 0t40 0"
              className={styles.wave}
            />
            <text x="715" y="395" className={styles.seaLabel}>
              Bay of Bengal
            </text>
            <path d="M150 120L500 195" className={styles.road} />
            <path d="M500 195L620 330" className={styles.road} />
            <g className={styles.chip}>
              <rect x="255" y="128" width="150" height="30" rx="15" />
              <text x="330" y="148">
                ≈ 18–25 km
              </text>
            </g>
            <g className={styles.chip}>
              <rect x="500" y="250" width="150" height="30" rx="15" />
              <text x="575" y="270">
                ≈ 15–20 km
              </text>
            </g>
            <g>
              <circle cx="150" cy="120" r="11" className={styles.town} />
              <text x="150" y="98" className={styles.label}>
                Mayiladuthurai
              </text>
              <text x="150" y="150" className={styles.sub}>
                railway junction
              </text>
            </g>
            <g>
              <circle cx="620" cy="330" r="11" className={styles.town} />
              <text x="620" y="360" className={styles.label}>
                Karaikal
              </text>
            </g>
            <g>
              <circle cx="500" cy="195" r="26" className={styles.glow} />
              <circle cx="500" cy="195" r="14" className={styles.temple} />
              <text x="500" y="158" className={styles.labelBig}>
                Thirukadaiyur
              </text>
              <text x="500" y="232" className={styles.sub}>
                Amirthaghateswarar Temple
              </text>
            </g>
          </svg>
        )}
      </div>
      <figcaption className={styles.caption}>
        <p>
          Sketch map, not to scale. Distances are planning estimates. Check live directions and
          travel time on your travel date.
        </p>
        <div className={styles.actions}>
          {live ? (
            <button type="button" onClick={() => setLive(false)}>
              Back to sketch map
            </button>
          ) : (
            <button type="button" onClick={() => setLive(true)}>
              Load live map
            </button>
          )}
          <a href={OPEN_URL}>Open in Google Maps</a>
          <a href={route("Mayiladuthurai")}>From Mayiladuthurai</a>
          <a href={route("Karaikal")}>From Karaikal</a>
        </div>
      </figcaption>
    </figure>
  );
}
