"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import styles from "./FloatingWhatsApp.module.css";

type FloatingWhatsAppProps = {
  href: string;
  /** Accessible name */
  label: string;
  /** Short tooltip shown on hover and focus, for example "Chat with us" */
  tooltip?: string;
};

const PULSES = 3;
const STORAGE_KEY = "whatsapp-pulses";

function readCount(): number {
  try {
    return Number(window.sessionStorage.getItem(STORAGE_KEY) ?? "0") || 0;
  } catch {
    return 0;
  }
}

/**
 * Round green WhatsApp button. A soft ring pulses every 8 seconds, three times in all per
 * browser session, then stays still. The count is kept in sessionStorage so moving between pages
 * does not start the pulses again. No pulse at all with reduced motion. A glow sweep loops inside
 * the button (the shared .btn-shine).
 */
export function FloatingWhatsApp({ href, label, tooltip }: FloatingWhatsAppProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const done = readCount();
    if (done >= PULSES) return;
    element.style.setProperty("--pulses", String(PULSES - done));
    element.dataset.pulsing = "true";
    const onIteration = (event: Event) => {
      // Only the pulse counts: the glow sweep inside the button loops on its own
      const name = (event as AnimationEvent).animationName;
      if (name && !name.includes("ring")) return;
      try {
        window.sessionStorage.setItem(STORAGE_KEY, String(readCount() + 1));
      } catch {
        /* the pulses simply repeat on the next page */
      }
    };
    element.addEventListener("animationiteration", onIteration);
    element.addEventListener("animationend", onIteration);
    return () => {
      element.removeEventListener("animationiteration", onIteration);
      element.removeEventListener("animationend", onIteration);
    };
  }, []);

  return (
    <a
      ref={ref}
      data-print="hide"
      className={styles.fab}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <span className={styles.pulse} aria-hidden="true" />
      {/* The face holds the glow sweep, so the tooltip beside it is not clipped */}
      <span className={`btn-shine ${styles.face}`}>
        <MessageCircle aria-hidden="true" size={28} />
      </span>
      {tooltip ? (
        <span className={styles.tooltip} aria-hidden="true">
          {tooltip}
        </span>
      ) : null}
    </a>
  );
}
