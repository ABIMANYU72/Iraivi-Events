"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./MapCard.module.css";

type MapCardProps = {
  src: string;
  title: string;
  buttonLabel: string;
  note: string;
};

/**
 * A map card that shows a stylised, drawn map (roads and a pin, in token colours) until the visitor
 * presses the button. Google Maps is requested only then, for privacy and speed, and fades in.
 */
export function MapCard({ src, title, buttonLabel, note }: MapCardProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={styles.frame}>
      {loaded ? (
        <iframe
          title={title}
          src={src}
          className={styles.iframe}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className={styles.placeholder}>
          <svg
            className={styles.roads}
            viewBox="0 0 600 300"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
          >
            <g fill="none" stroke="currentColor" strokeLinecap="round">
              <path
                d="M-20 220C120 190 200 120 330 130S520 60 640 40"
                strokeWidth="14"
                opacity="0.18"
              />
              <path
                d="M-20 220C120 190 200 120 330 130S520 60 640 40"
                strokeWidth="2"
                strokeDasharray="10 12"
                opacity="0.5"
              />
              <path d="M180 320C200 240 260 190 330 130" strokeWidth="10" opacity="0.14" />
              <path d="M420 320C430 250 470 200 520 170" strokeWidth="8" opacity="0.12" />
              <path d="M60 40C130 70 190 60 250 20" strokeWidth="8" opacity="0.12" />
            </g>
            <g className={styles.pin}>
              <path d="M330 94c-14 0-24 10-24 24 0 18 24 42 24 42s24-24 24-42c0-14-10-24-24-24Z" />
              <circle cx="330" cy="118" r="8" className={styles.hole} />
            </g>
          </svg>
          <div className={styles.content}>
            <Button onClick={() => setLoaded(true)} className={styles.button}>
              {buttonLabel}
            </Button>
            <p className={styles.note}>{note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
