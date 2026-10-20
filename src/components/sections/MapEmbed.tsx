"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./MapEmbed.module.css";

type MapEmbedProps = {
  src: string;
  title: string;
  buttonLabel: string;
  note: string;
};

/** Google Maps is requested only after the visitor clicks, for privacy and speed. */
export function MapEmbed({ src, title, buttonLabel, note }: MapEmbedProps) {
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
          <Button onClick={() => setLoaded(true)}>{buttonLabel}</Button>
          <p className={styles.note}>{note}</p>
        </div>
      )}
    </div>
  );
}
