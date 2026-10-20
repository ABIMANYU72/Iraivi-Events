"use client";

import { Flower2, X } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import styles from "./AnnouncementBar.module.css";

type AnnouncementBarProps = {
  text?: string;
  /** Accessible name of the dismiss button */
  dismissLabel?: string;
};

const EVENT = "announcement-dismissed";

/** Dismissal lasts for the browser session and is remembered per message. */
function storageKey(text: string): string {
  return `announcement-dismissed:${text}`;
}

function readDismissed(text: string): boolean {
  try {
    return window.sessionStorage.getItem(storageKey(text)) === "1";
  } catch {
    return false;
  }
}

/**
 * Slim bar above the header: a lotus, the message in gold on deep maroon, and a close button.
 * It fades in slowly and a soft light passes over the text once. Renders nothing when there is no
 * text, and stays closed for the rest of the session once dismissed.
 */
export function AnnouncementBar({ text, dismissLabel = "Close" }: AnnouncementBarProps) {
  const message = text ?? "";
  const subscribe = useCallback((onChange: () => void) => {
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);
  const dismissed = useSyncExternalStore(
    subscribe,
    () => readDismissed(message),
    () => false,
  );

  if (!message || dismissed) return null;

  function dismiss() {
    try {
      window.sessionStorage.setItem(storageKey(message), "1");
    } catch {
      /* storage may be blocked; the bar then comes back on the next page, which is fine */
    }
    window.dispatchEvent(new Event(EVENT));
  }

  return (
    <div className={styles.bar} data-section="announcement" data-print="hide">
      <div className={styles.inner}>
        <Flower2 aria-hidden="true" size={16} className={styles.icon} />
        <p className={styles.text}>{message}</p>
      </div>
      <button type="button" className={styles.close} aria-label={dismissLabel} onClick={dismiss}>
        <X aria-hidden="true" size={16} />
      </button>
    </div>
  );
}
